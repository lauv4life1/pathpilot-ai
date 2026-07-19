// 哔哩哔哩API服务
// 使用代理解决跨域问题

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

// 开发环境使用Vite代理，生产环境使用公共代理
const isDev = import.meta.env.DEV;
const API_BASE = isDev ? '/bilibili-api' : 'https://api.allorigins.win/raw?url=';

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

// 搜索B站视频
export const searchBilibiliVideos = async (
  keyword: string,
  page: number = 1,
  pageSize: number = 10
): Promise<BilibiliVideo[]> => {
  try {
    const endpoint = `/x/web-interface/search/type?keyword=${encodeURIComponent(keyword)}&search_type=video&page=${page}&pagesize=${pageSize}`;
    const url = isDev ? `${API_BASE}${endpoint}` : `${API_BASE}${encodeURIComponent(`https://api.bilibili.com${endpoint}`)}`;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.bilibili.com'
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: BilibiliSearchResult = await response.json();
    
    if (data.code !== 0) {
      throw new Error(`Bilibili API error: ${data.message}`);
    }
    
    return data.data.result || [];
  } catch (error) {
    console.error('Error searching Bilibili videos:', error);
    return [];
  }
};

// 获取热门视频
export const getBilibiliHotVideos = async (
  rid: number = 0, // 0=全站, 1=动画, 3=音乐, 4=游戏, 5=娱乐, 36=科技
  pageSize: number = 20
): Promise<BilibiliVideo[]> => {
  try {
    const endpoint = `/x/web-interface/ranking/v2?rid=${rid}&type=all`;
    const url = isDev ? `${API_BASE}${endpoint}` : `${API_BASE}${encodeURIComponent(`https://api.bilibili.com${endpoint}`)}`;
    
    const response = await fetch(url, {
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
    const url = isDev ? `${API_BASE}${endpoint}` : `${API_BASE}${encodeURIComponent(`https://api.bilibili.com${endpoint}`)}`;
    
    const response = await fetch(url, {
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