// 哔哩哔哩API服务
// 使用多种代理方案解决跨域问题

export interface BilibiliVideo {
  bvid: string;
  aid: number;
  title: string;
  description: string;
  pic: string;
  owner: {
    mid: number;
    name: string;
    face: string;
  };
  stat: {
    view: number;
    danmaku: number;
    reply: number;
    favorite: number;
    coin: number;
    share: number;
    like: number;
  };
  duration: number;
  pubdate: number;
  tag?: string[];
  tname?: string;
}

export interface BilibiliSearchResult {
  code: number;
  message: string;
  data: {
    result: BilibiliVideo[];
    seid: string;
    page: number;
    pagesize: number;
    numResults: number;
    numPages: number;
  };
}

export interface BilibiliRankingResult {
  code: number;
  message: string;
  data: {
    list: BilibiliVideo[];
  };
}

// 开发环境使用Vite代理，生产环境使用多个代理备选
const isDev = import.meta.env.DEV;

// 多个CORS代理备选
const CORS_PROXIES = [
  'https://corsproxy.io/?',
  'https://api.allorigins.win/raw?url=',
  'https://cors-anywhere.herokuapp.com/'
];

// 当前使用的代理索引
let currentProxyIndex = 0;

// 获取下一个代理
const getNextProxy = () => {
  currentProxyIndex = (currentProxyIndex + 1) % CORS_PROXIES.length;
  return CORS_PROXIES[currentProxyIndex];
};

// 格式化播放量
export const formatViewCount = (count: number): string => {
  if (count >= 10000) {
    return (count / 10000).toFixed(1) + '万';
  }
  return count.toString();
};

// 格式化时长
export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

// 格式化时间
export const formatPubDate = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  const now = new Date();
  const diffTime = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return '今天';
  } else if (diffDays === 1) {
    return '昨天';
  } else if (diffDays < 7) {
    return `${diffDays}天前`;
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks}周前`;
  } else {
    const months = Math.floor(diffDays / 30);
    return `${months}个月前`;
  }
};

// 带重试的fetch函数
const fetchWithRetry = async (url: string, options: RequestInit, retries = 2): Promise<Response> => {
  try {
    const response = await fetch(url, options);
    if (!response.ok && retries > 0) {
      console.log(`Request failed with status ${response.status}, retrying...`);
      // 切换到下一个代理
      if (!isDev) {
        const nextProxy = getNextProxy();
        const newUrl = url.replace(/https?:\/\/[^?]+\?/, nextProxy);
        return fetchWithRetry(newUrl, options, retries - 1);
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response;
  } catch (error) {
    if (retries > 0) {
      console.log('Request failed, retrying...');
      // 切换到下一个代理
      if (!isDev) {
        const nextProxy = getNextProxy();
        const newUrl = url.replace(/https?:\/\/[^?]+\?/, nextProxy);
        return fetchWithRetry(newUrl, options, retries - 1);
      }
    }
    throw error;
  }
};

// 搜索B站视频 - 使用热门视频API作为备选
export const searchBilibiliVideos = async (
  keyword: string,
  page: number = 1,
  pageSize: number = 10
): Promise<BilibiliVideo[]> => {
  try {
    // 首先尝试使用搜索API
    const searchEndpoint = `/x/web-interface/search/type?keyword=${encodeURIComponent(keyword)}&search_type=video&page=${page}&pagesize=${pageSize}`;
    const searchUrl = isDev ? `/bilibili-api${searchEndpoint}` : `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://api.bilibili.com${searchEndpoint}`)}`;
    
    const searchResponse = await fetchWithRetry(searchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.bilibili.com'
      }
    });
    
    if (searchResponse.ok) {
      const searchData: BilibiliSearchResult = await searchResponse.json();
      if (searchData.code === 0 && searchData.data.result) {
        return searchData.data.result;
      }
    }
    
    // 如果搜索API失败，使用热门视频API
    console.log('Search API failed, using popular videos API');
    const popularEndpoint = `/x/web-interface/popular?ps=50&pn=1`;
    const popularUrl = isDev ? `/bilibili-api${popularEndpoint}` : `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://api.bilibili.com${popularEndpoint}`)}`;
    
    const popularResponse = await fetchWithRetry(popularUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.bilibili.com'
      }
    });
    
    if (!popularResponse.ok) {
      throw new Error(`HTTP error! status: ${popularResponse.status}`);
    }
    
    const popularData: BilibiliRankingResult = await popularResponse.json();
    
    if (popularData.code !== 0) {
      throw new Error(`Bilibili API error: ${popularData.message}`);
    }
    
    // 在热门视频中搜索关键词
    const videos = popularData.data.list || [];
    const filteredVideos = videos.filter(video => 
      video.title.toLowerCase().includes(keyword.toLowerCase()) ||
      video.description.toLowerCase().includes(keyword.toLowerCase()) ||
      video.tname?.toLowerCase().includes(keyword.toLowerCase())
    );
    
    return filteredVideos.slice(0, pageSize);
  } catch (error) {
    console.error('Error searching Bilibili videos:', error);
    return [];
  }
};

// 获取热门视频 - 使用热门视频API
export const getBilibiliHotVideos = async (
  pageSize: number = 20
): Promise<BilibiliVideo[]> => {
  try {
    // 使用热门视频API，这个API更稳定
    const endpoint = `/x/web-interface/popular?ps=${pageSize}&pn=1`;
    const url = isDev ? `/bilibili-api${endpoint}` : `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://api.bilibili.com${endpoint}`)}`;
    
    const response = await fetchWithRetry(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.bilibili.com'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: BilibiliRankingResult = await response.json();
    
    if (data.code !== 0) {
      throw new Error(`Bilibili API error: ${data.message}`);
    }
    
    return (data.data.list || []).slice(0, pageSize);
  } catch (error) {
    console.error('Error fetching Bilibili hot videos:', error);
    return [];
  }
};

// 获取视频详情
export const getBilibiliVideoDetail = async (bvid: string): Promise<BilibiliVideo | null> => {
  try {
    const endpoint = `/x/web-interface/view?bvid=${bvid}`;
    const url = isDev ? `/bilibili-api${endpoint}` : `${CORS_PROXIES[0]}${encodeURIComponent(`https://api.bilibili.com${endpoint}`)}`;
    
    const response = await fetchWithRetry(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.bilibili.com'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.code !== 0) {
      throw new Error(`Bilibili API error: ${data.message}`);
    }
    
    return data.data;
  } catch (error) {
    console.error('Error fetching Bilibili video detail:', error);
    return null;
  }
};

// 获取视频封面URL
export const getBilibiliCoverUrl = (pic: string): string => {
  if (pic.startsWith('//')) {
    return `https:${pic}`;
  }
  return pic;
};

// 获取视频链接
export const getBilibiliVideoUrl = (bvid: string): string => {
  return `https://www.bilibili.com/video/${bvid}`;
};

// 获取用户空间链接
export const getBilibiliUserSpaceUrl = (mid: number): string => {
  return `https://space.bilibili.com/${mid}`;
};

// 预设的编程学习相关搜索关键词
export const PROGRAMMING_KEYWORDS = [
  'JavaScript教程',
  'Python入门',
  'React实战',
  'Vue.js教程',
  'Java编程',
  'C++学习',
  '算法数据结构',
  '前端开发',
  '后端开发',
  '数据库教程',
  'Linux教程',
  'Git教程',
  'Docker教程',
  '机器学习入门',
  '深度学习',
];

// 获取随机编程关键词
export const getRandomProgrammingKeyword = (): string => {
  const randomIndex = Math.floor(Math.random() * PROGRAMMING_KEYWORDS.length);
  return PROGRAMMING_KEYWORDS[randomIndex];
};