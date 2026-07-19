import { Domain } from "./types";

export const domains: Domain[] = [
  {
    id: "javascript",
    name: "JavaScript",
    description: "从基础语法到高级特性的完整 JavaScript 知识体系",
    icon: "⚡",
    color: "#F7DF1E",
    gradient: "from-yellow-400 to-amber-500",
    nodes: [
      {
        id: "variables",
        title: "变量与类型",
        description: "JavaScript 的基础数据类型和变量声明",
        category: "基础",
        icon: "📦",
        difficulty: "beginner",
        position: { x: 200, y: 80 },
        content: {
          explanation:
            "JavaScript 有 7 种基本数据类型：Number、String、Boolean、Null、Undefined、Symbol 和 BigInt。变量可以使用 var、let 或 const 声明，其中 let 和 const 是 ES6 引入的块级作用域变量。理解类型系统是掌握 JavaScript 的第一步。",
          keyPoints: [
            "let 用于可变变量，const 用于不可变绑定",
            "typeof 运算符可以检查变量类型",
            "JavaScript 是动态类型语言",
            "null 和 undefined 是不同的值",
          ],
          codeExample: `// 变量声明
let name = "Alice";
const age = 25;
var legacy = true; // 避免使用

// 基本类型
let count = 42;          // Number
let greeting = "hello";  // String
let isActive = true;     // Boolean
let nothing = null;      // Null
let undef;               // Undefined

// 类型检查
console.log(typeof count);    // "number"
console.log(typeof greeting); // "string"`,
          exercise: {
            question: "以下哪种声明方式具有块级作用域？",
            options: ["var", "let", "function", "以上所有"],
            correctIndex: 1,
            explanation:
              "let 和 const 具有块级作用域，而 var 只有函数作用域。",
          },
        },
      },
      {
        id: "control-flow",
        title: "控制流",
        description: "条件判断和循环结构",
        category: "基础",
        icon: "🔀",
        difficulty: "beginner",
        position: { x: 500, y: 80 },
        content: {
          explanation:
            "控制流是程序执行顺序的基础。条件语句（if/else、switch）让程序根据不同条件执行不同代码，循环语句（for、while、for...of）让程序重复执行某段代码。掌握控制流是编写有意义程序的关键。",
          keyPoints: [
            "if/else 用于简单条件判断",
            "switch 适合多分支选择",
            "for...of 遍历可迭代对象",
            "for...in 遍历对象属性",
          ],
          codeExample: `// 条件判断
const score = 85;
if (score >= 90) {
  console.log("优秀");
} else if (score >= 80) {
  console.log("良好");
} else {
  console.log("继续努力");
}

// 循环
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// for...of 遍历数组
const fruits = ["apple", "banana"];
for (const fruit of fruits) {
  console.log(fruit);
}`,
          exercise: {
            question: "for...of 循环可以遍历以下哪种类型？",
            options: ["普通对象", "数组", "数字", "布尔值"],
            correctIndex: 1,
            explanation: "for...of 用于遍历可迭代对象，如数组、字符串、Map、Set 等。",
          },
        },
      },
      {
        id: "functions",
        title: "函数",
        description: "函数声明、表达式和箭头函数",
        category: "核心",
        icon: "🔧",
        difficulty: "beginner",
        position: { x: 800, y: 80 },
        content: {
          explanation:
            "函数是 JavaScript 的一等公民，可以赋值给变量、作为参数传递、作为返回值。ES6 引入的箭头函数提供了更简洁的语法，并且没有自己的 this 绑定。理解函数是深入 JavaScript 的关键。",
          keyPoints: [
            "函数声明会被提升，函数表达式不会",
            "箭头函数不绑定自己的 this",
            "默认参数让函数更灵活",
            "剩余参数用 ...args 收集多余参数",
          ],
          codeExample: `// 函数声明
function greet(name) {
  return \`Hello, \${name}!\`;
}

// 函数表达式
const add = function(a, b) {
  return a + b;
};

// 箭头函数
const multiply = (a, b) => a * b;

// 默认参数
function createUser(name, role = "user") {
  return { name, role };
}

// 剩余参数
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}`,
          exercise: {
            question: "箭头函数与普通函数的主要区别是什么？",
            options: [
              "箭头函数更快",
              "箭头函数不绑定自己的 this",
              "箭头函数不能有参数",
              "箭头函数会被提升",
            ],
            correctIndex: 1,
            explanation: "箭头函数不会创建自己的 this 绑定，它会捕获所在上下文的 this 值。",
          },
        },
      },
      {
        id: "arrays",
        title: "数组",
        description: "数组操作和高阶函数",
        category: "核心",
        icon: "📚",
        difficulty: "intermediate",
        position: { x: 150, y: 260 },
        content: {
          explanation:
            "数组是 JavaScript 中最常用的数据结构。ES6 引入了许多强大的数组方法，如 map、filter、reduce 等，这些方法支持函数式编程风格，让代码更简洁、更易读。",
          keyPoints: [
            "map 返回新数组，不修改原数组",
            "filter 根据条件筛选元素",
            "reduce 将数组归约为单个值",
            "find/findIndex 查找元素",
            "解构赋值简化数组操作",
          ],
          codeExample: `const numbers = [1, 2, 3, 4, 5];

// map - 转换每个元素
const doubled = numbers.map(n => n * 2);
// [2, 4, 6, 8, 10]

// filter - 筛选元素
const evens = numbers.filter(n => n % 2 === 0);
// [2, 4]

// reduce - 累积计算
const sum = numbers.reduce((acc, n) => acc + n, 0);
// 15

// 解构赋值
const [first, second, ...rest] = numbers;
// first=1, second=2, rest=[3,4,5]`,
          exercise: {
            question: "哪个方法会返回一个新数组而不修改原数组？",
            options: ["push", "splice", "map", "sort"],
            correctIndex: 2,
            explanation: "map、filter、reduce 等方法都是纯函数式操作，返回新数组而不修改原数组。",
          },
        },
      },
      {
        id: "objects",
        title: "对象",
        description: "对象操作和解构赋值",
        category: "核心",
        icon: "🗂️",
        difficulty: "intermediate",
        position: { x: 450, y: 260 },
        content: {
          explanation:
            "对象是 JavaScript 的核心数据结构，几乎一切都是对象。ES6 的解构赋值和展开运算符大大简化了对象操作。理解对象对于掌握 JavaScript 至关重要。",
          keyPoints: [
            "对象是键值对的集合",
            "解构赋值提取属性",
            "展开运算符合并对象",
            "Object.keys/values/entries 遍历对象",
          ],
          codeExample: `// 对象创建
const user = {
  name: "Alice",
  age: 25,
  greet() {
    return \`Hi, I'm \${this.name}\`;
  }
};

// 解构赋值
const { name, age } = user;

// 展开运算符
const updated = { ...user, age: 26 };

// 计算属性名
const key = "color";
const obj = { [key]: "blue" };`,
          exercise: {
            question: "展开运算符 ... 可以用于以下哪种操作？",
            options: ["复制对象", "合并对象", "提取属性", "以上所有"],
            correctIndex: 3,
            explanation: "展开运算符非常灵活，可以用于复制、合并对象，以及在解构中收集剩余属性。",
          },
        },
      },
      {
        id: "closures",
        title: "闭包",
        description: "作用域链和闭包原理",
        category: "进阶",
        icon: "🔒",
        difficulty: "intermediate",
        position: { x: 300, y: 440 },
        content: {
          explanation:
            "闭包是 JavaScript 最强大的特性之一。当一个函数能够访问其外部函数的变量时，就形成了闭包。闭包让函数可以“记住“创建时的环境，这在许多设计模式中都有应用。",
          keyPoints: [
            "闭包让函数访问外部作用域的变量",
            "闭包常用于数据封装和工厂函数",
            "注意闭包可能导致的内存泄漏",
            "IIFE 是闭包的常见应用",
          ],
          codeExample: `// 闭包基础
function createCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    getCount: () => count,
  };
}

const counter = createCounter();
counter.increment(); // 1
counter.increment(); // 2
counter.getCount();  // 2

// 闭包实现私有变量
function createPerson(name) {
  return {
    getName: () => name,
    setName: (newName) => { name = newName; },
  };
}`,
          exercise: {
            question: "闭包的主要作用是什么？",
            options: [
              "提高性能",
              "访问外部函数的变量",
              "创建全局变量",
              "避免使用函数",
            ],
            correctIndex: 1,
            explanation: "闭包允许函数访问并操作其外部作用域中的变量，即使外部函数已经执行完毕。",
          },
        },
      },
      {
        id: "async",
        title: "异步编程",
        description: "Promise 和 async/await",
        category: "进阶",
        icon: "⏰",
        difficulty: "intermediate",
        position: { x: 600, y: 440 },
        content: {
          explanation:
            "JavaScript 是单线程语言，通过异步编程处理耗时操作。从回调函数到 Promise，再到 async/await，异步编程的演进让代码越来越易读。掌握异步是成为专业 JS 开发者的必经之路。",
          keyPoints: [
            "Promise 代表异步操作的最终结果",
            "async/await 是 Promise 的语法糖",
            "Promise.all 并行执行多个异步操作",
            "错误处理使用 try/catch",
          ],
          codeExample: `// Promise
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve("data"), 1000);
  });
}

// async/await
async function loadData() {
  try {
    const data = await fetchData();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// 并行执行
const [users, posts] = await Promise.all([
  fetchUsers(),
  fetchPosts(),
]);`,
          exercise: {
            question: "async 函数返回什么类型的值？",
            options: ["普通值", "Promise", "undefined", "回调函数"],
            correctIndex: 1,
            explanation: "async 函数总是返回一个 Promise，即使函数体中返回的是普通值。",
          },
        },
      },
      {
        id: "prototypes",
        title: "原型与类",
        description: "原型链和 ES6 class 语法",
        category: "进阶",
        icon: "🏗️",
        difficulty: "advanced",
        position: { x: 900, y: 260 },
        content: {
          explanation:
            "JavaScript 使用原型链实现继承。每个对象都有一个 [[Prototype]] 指向其原型对象。ES6 的 class 语法让面向对象编程更直观，但底层仍然是基于原型的。",
          keyPoints: [
            "每个对象都有原型链",
            "class 是原型链的语法糖",
            "extends 实现继承",
            "super 调用父类方法",
          ],
          codeExample: `// ES6 Class
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    return \`\${this.name} makes a sound\`;
  }
}

// 继承
class Dog extends Animal {
  speak() {
    return \`\${this.name} barks\`;
  }
}

const dog = new Dog("Rex");
dog.speak(); // "Rex barks"`,
          exercise: {
            question: "ES6 的 class 语法本质上基于什么？",
            options: ["闭包", "原型链", "模块", "代理"],
            correctIndex: 1,
            explanation: "class 语法只是原型链的语法糖，底层仍然是基于原型的继承机制。",
          },
        },
      },
      {
        id: "dom",
        title: "DOM 操作",
        description: "文档对象模型和事件处理",
        category: "进阶",
        icon: "🌐",
        difficulty: "intermediate",
        position: { x: 150, y: 620 },
        content: {
          explanation:
            "DOM（文档对象模型）是 JavaScript 与网页交互的桥梁。通过 DOM API，我们可以动态修改页面内容、样式和结构。事件处理让页面能够响应用户操作。",
          keyPoints: [
            "querySelector 选择元素",
            "addEventListener 绑定事件",
            "事件委托优化性能",
            "classList 操作 CSS 类",
          ],
          codeExample: `// 选择元素
const btn = document.querySelector('.btn');

// 添加事件监听
btn.addEventListener('click', (e) => {
  e.target.classList.toggle('active');
});

// 事件委托
document.querySelector('.list').addEventListener('click', (e) => {
  if (e.target.matches('.item')) {
    console.log('Item clicked:', e.target.textContent);
  }
});

// 创建元素
const div = document.createElement('div');
div.textContent = 'Hello';
document.body.appendChild(div);`,
          exercise: {
            question: "事件委托的主要优势是什么？",
            options: [
              "代码更短",
              "减少内存使用",
              "提高渲染速度",
              "更好的浏览器兼容性",
            ],
            correctIndex: 1,
            explanation: "事件委托通过在父元素上监听事件，减少了需要绑定的事件监听器数量，从而降低内存使用。",
          },
        },
      },
      {
        id: "es6",
        title: "ES6+ 语法",
        description: "现代 JavaScript 语法特性",
        category: "进阶",
        icon: "✨",
        difficulty: "intermediate",
        position: { x: 450, y: 620 },
        content: {
          explanation:
            "ES6（ECMAScript 2015）及后续版本引入了大量新特性，让 JavaScript 更加强大和易用。解构、展开、模板字符串、可选链等特性已经成为现代 JS 开发的标配。",
          keyPoints: [
            "模板字符串支持多行和插值",
            "可选链 ?. 安全访问属性",
            "空值合并 ?? 处理 null/undefined",
            "动态导入按需加载模块",
          ],
          codeExample: `// 模板字符串
const name = "World";
const greeting = \`Hello, \${name}!\`;

// 可选链
const street = user?.address?.street;

// 空值合并
const value = null ?? "default"; // "default"

// 动态导入
const module = await import('./math.js');

// Promise.allSettled
const results = await Promise.allSettled([
  fetch('/api/a'),
  fetch('/api/b'),
]);`,
          exercise: {
            question: "可选链 ?. 遇到 null 或 undefined 时会返回什么？",
            options: ["抛出错误", "返回 undefined", "返回 null", "返回空对象"],
            correctIndex: 1,
            explanation: "可选链遇到 null 或 undefined 时会短路并返回 undefined，而不是抛出错误。",
          },
        },
      },
      {
        id: "error-handling",
        title: "错误处理",
        description: "异常捕获和错误边界",
        category: "高级",
        icon: "🛡️",
        difficulty: "advanced",
        position: { x: 750, y: 620 },
        content: {
          explanation:
            "健壮的错误处理是生产级代码的必备特性。try/catch 捕获同步错误，.catch() 和 try/catch+await 处理异步错误。自定义错误类让错误处理更加清晰。",
          keyPoints: [
            "try/catch 捕获同步异常",
            "async/await 配合 try/catch",
            "自定义 Error 类",
            "finally 用于清理资源",
          ],
          codeExample: `// 自定义错误类
class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.field = field;
    this.name = 'ValidationError';
  }
}

// 错误处理
function validateAge(age) {
  if (age < 0) {
    throw new ValidationError('age', '年龄不能为负数');
  }
  return true;
}

// 使用
try {
  validateAge(-5);
} catch (error) {
  if (error instanceof ValidationError) {
    console.error(\`\${error.field}: \${error.message}\`);
  }
}`,
          exercise: {
            question: "finally 块中的代码什么时候执行？",
            options: [
              "仅在没有错误时",
              "仅在有错误时",
              "总是执行",
              "从不执行",
            ],
            correctIndex: 2,
            explanation: "finally 块中的代码无论是否发生错误都会执行，通常用于清理资源。",
          },
        },
      },
      {
        id: "modules",
        title: "模块化",
        description: "ES Modules 和模块打包",
        category: "高级",
        icon: "📦",
        difficulty: "advanced",
        position: { x: 300, y: 800 },
        content: {
          explanation:
            "模块化让代码可以分割成独立、可复用的文件。ES Modules 是浏览器和 Node.js 的标准模块系统，支持静态分析和 tree-shaking 优化。",
          keyPoints: [
            "export 导出模块成员",
            "import 导入模块成员",
            "默认导出和命名导出",
            "动态导入实现代码分割",
          ],
          codeExample: `// math.js - 导出
export const PI = 3.14159;
export function add(a, b) { return a + b; }
export default class Calculator { ... }

// app.js - 导入
import Calculator, { PI, add } from './math.js';
import * as math from './math.js';

// 动态导入
async function loadFeature() {
  const { heavy } = await import('./heavy.js');
  heavy();
}`,
          exercise: {
            question: "一个模块可以有几个默认导出？",
            options: ["0 个", "1 个", "多个", "无限个"],
            correctIndex: 1,
            explanation: "每个模块只能有一个默认导出，但可以有多个命名导出。",
          },
        },
      },
      {
        id: "patterns",
        title: "设计模式",
        description: "常用的 JavaScript 设计模式",
        category: "高级",
        icon: "🎨",
        difficulty: "advanced",
        position: { x: 600, y: 800 },
        content: {
          explanation:
            "设计模式是解决常见编程问题的最佳实践。JavaScript 中常用的设计模式包括观察者模式、单例模式、工厂模式等。掌握这些模式能让你的代码更优雅、更易维护。",
          keyPoints: [
            "观察者模式实现事件系统",
            "单例模式确保唯一实例",
            "工厂模式创建对象",
            "策略模式封装算法",
          ],
          codeExample: `// 观察者模式
class EventEmitter {
  #listeners = new Map();
  
  on(event, callback) {
    if (!this.#listeners.has(event)) {
      this.#listeners.set(event, []);
    }
    this.#listeners.get(event).push(callback);
  }
  
  emit(event, ...args) {
    const callbacks = this.#listeners.get(event) || [];
    callbacks.forEach(cb => cb(...args));
  }
}

// 使用
const emitter = new EventEmitter();
emitter.on('data', (msg) => console.log(msg));
emitter.emit('data', 'Hello!');`,
          exercise: {
            question: "观察者模式的主要用途是什么？",
            options: [
              "创建单例对象",
              "实现事件驱动通信",
              "优化性能",
              "管理状态",
            ],
            correctIndex: 1,
            explanation: "观察者模式通过订阅/发布机制实现松耦合的事件驱动通信。",
          },
        },
      },
    ],
    edges: [
      { from: "variables", to: "control-flow" },
      { from: "variables", to: "functions" },
      { from: "variables", to: "arrays" },
      { from: "variables", to: "objects" },
      { from: "control-flow", to: "arrays" },
      { from: "functions", to: "closures" },
      { from: "functions", to: "dom" },
      { from: "arrays", to: "objects" },
      { from: "objects", to: "prototypes" },
      { from: "closures", to: "async" },
      { from: "variables", to: "es6" },
      { from: "es6", to: "modules" },
      { from: "async", to: "error-handling" },
      { from: "prototypes", to: "patterns" },
      { from: "dom", to: "es6" },
      { from: "error-handling", to: "patterns" },
    ],
  },
  {
    id: "python",
    name: "Python",
    description: "优雅而强大的 Python 编程语言知识图谱",
    icon: "🐍",
    color: "#3B82F6",
    gradient: "from-blue-400 to-cyan-500",
    nodes: [
      {
        id: "py-basics",
        title: "基础语法",
        description: "Python 的基础语法和数据类型",
        category: "基础",
        icon: "📝",
        difficulty: "beginner",
        position: { x: 250, y: 80 },
        content: {
          explanation: "Python 以其简洁优雅的语法著称。使用缩进表示代码块，支持动态类型。基础数据类型包括 int、float、str、bool、list、dict、tuple、set。",
          keyPoints: ["使用缩进而非大括号", "动态类型语言", "交互式解释器", "丰富的内置类型"],
          codeExample: `# 变量和类型
name = "Alice"
age = 25
height = 1.75
is_student = True

# 列表
fruits = ["apple", "banana", "cherry"]
fruits.append("date")

# 字典
person = {"name": "Alice", "age": 25}
print(person["name"])`,
          exercise: { question: "Python 使用什么表示代码块？", options: ["大括号", "缩进", "关键字", "分号"], correctIndex: 1, explanation: "Python 使用缩进（通常是4个空格）来表示代码块，这是其独特的语法特点。" },
        },
      },
      {
        id: "py-control",
        title: "控制流",
        description: "条件和循环语句",
        category: "基础",
        icon: "🔄",
        difficulty: "beginner",
        position: { x: 550, y: 80 },
        content: {
          explanation: "Python 的控制流语句简洁直观。if/elif/else 进行条件判断，for 和 while 实现循环。Python 的 for 循环实际上是 for-each，直接遍历可迭代对象。",
          keyPoints: ["if/elif/else 条件判断", "for 遍历可迭代对象", "while 条件循环", "break/continue 控制流程"],
          codeExample: `# 条件判断
score = 85
if score >= 90:
    print("优秀")
elif score >= 80:
    print("良好")
else:
    print("继续努力")

# for 循环
for i in range(5):
    print(i)

# 列表推导式
squares = [x**2 for x in range(10)]`,
          exercise: { question: "Python 的 for 循环本质上是什么类型？", options: ["计数循环", "for-each 循环", "do-while 循环", "无限循环"], correctIndex: 1, explanation: "Python 的 for 循环本质上是 for-each，直接遍历可迭代对象中的元素。" },
        },
      },
      {
        id: "py-functions",
        title: "函数",
        description: "函数定义和高级用法",
        category: "核心",
        icon: "🔧",
        difficulty: "intermediate",
        position: { x: 850, y: 80 },
        content: {
          explanation: "Python 函数使用 def 关键字定义，支持默认参数、关键字参数、可变参数。装饰器是 Python 的强大特性，可以修改或增强函数行为。",
          keyPoints: ["def 定义函数", "*args 和 **kwargs 接收可变参数", "装饰器增强函数", "lambda 匿名函数"],
          codeExample: `# 基础函数
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

# 可变参数
def sum_all(*args):
    return sum(args)

# 装饰器
def timer(func):
    def wrapper(*args, **kwargs):
        import time
        start = time.time()
        result = func(*args, **kwargs)
        print(f"耗时: {time.time() - start:.2f}s")
        return result
    return wrapper`,
          exercise: { question: "装饰器的作用是什么？", options: ["定义类", "修改或增强函数", "创建变量", "处理异常"], correctIndex: 1, explanation: "装饰器是一种设计模式，用于在不修改原函数代码的情况下扩展函数功能。" },
        },
      },
      {
        id: "py-oop",
        title: "面向对象",
        description: "类和继承",
        category: "进阶",
        icon: "🏗️",
        difficulty: "intermediate",
        position: { x: 200, y: 280 },
        content: {
          explanation: "Python 完全支持面向对象编程。类使用 class 关键字定义，支持继承、多态、封装。特殊方法（魔术方法）让自定义类可以像内置类型一样使用。",
          keyPoints: ["class 定义类", "__init__ 构造方法", "继承和多态", "魔术方法如 __str__, __len__"],
          codeExample: `class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        raise NotImplementedError

class Dog(Animal):
    def speak(self):
        return f"{self.name} barks!"

dog = Dog("Rex")
print(dog.speak())  # Rex barks!`,
          exercise: { question: "Python 中的 __init__ 方法是什么？", options: ["析构方法", "构造方法", "静态方法", "类方法"], correctIndex: 1, explanation: "__init__ 是 Python 类的构造方法，在创建对象时自动调用。" },
        },
      },
      {
        id: "py-data",
        title: "数据结构",
        description: "列表、字典、集合等数据结构",
        category: "核心",
        icon: "📊",
        difficulty: "intermediate",
        position: { x: 500, y: 280 },
        content: {
          explanation: "Python 内置了丰富的数据结构：list（列表）、dict（字典）、set（集合）、tuple（元组）。每种数据结构都有其特定用途和性能特点。",
          keyPoints: ["list 有序可变序列", "dict 键值对映射", "set 无序不重复集合", "tuple 有序不可变序列"],
          codeExample: `# 列表推导式
squares = [x**2 for x in range(10)]

# 字典推导式
word_lengths = {w: len(w) for w in ["hello", "world"]}

# 集合操作
set_a = {1, 2, 3}
set_b = {3, 4, 5}
print(set_a | set_b)  # 并集
print(set_a & set_b)  # 交集`,
          exercise: { question: "以下哪种数据结构不允许重复元素？", options: ["list", "dict", "set", "tuple"], correctIndex: 2, explanation: "set（集合）自动去重，不允许包含重复元素。" },
        },
      },
      {
        id: "py-io",
        title: "文件与IO",
        description: "文件操作和异常处理",
        category: "进阶",
        icon: "📁",
        difficulty: "intermediate",
        position: { x: 800, y: 280 },
        content: {
          explanation: "Python 的文件操作简洁优雅。with 语句确保文件正确关闭。try/except 处理异常，让程序更加健壮。",
          keyPoints: ["with 语句自动管理资源", "try/except 捕获异常", "with open 读写文件", "JSON 序列化和反序列化"],
          codeExample: `# 文件读写
with open("data.txt", "w") as f:
    f.write("Hello, World!")

with open("data.txt", "r") as f:
    content = f.read()

# 异常处理
try:
    result = 10 / 0
except ZeroDivisionError:
    print("不能除以零")
finally:
    print("清理完成")`,
          exercise: { question: "with 语句的主要作用是什么？", options: ["定义变量", "自动管理资源", "创建循环", "定义函数"], correctIndex: 1, explanation: "with 语句确保资源（如文件）在使用后被正确关闭，即使发生异常也是如此。" },
        },
      },
    ],
    edges: [
      { from: "py-basics", to: "py-control" },
      { from: "py-basics", to: "py-functions" },
      { from: "py-basics", to: "py-data" },
      { from: "py-control", to: "py-data" },
      { from: "py-functions", to: "py-oop" },
      { from: "py-data", to: "py-oop" },
      { from: "py-oop", to: "py-io" },
      { from: "py-functions", to: "py-io" },
    ],
  },
  {
    id: "sql",
    name: "SQL",
    description: "数据库查询与管理的核心语言",
    icon: "🗄️",
    color: "#10B981",
    gradient: "from-emerald-400 to-teal-500",
    nodes: [
      {
        id: "sql-select",
        title: "SELECT 查询",
        description: "基础查询语法",
        category: "基础",
        icon: "🔍",
        difficulty: "beginner",
        position: { x: 250, y: 80 },
        content: {
          explanation: "SELECT 是 SQL 中最常用的语句，用于从数据库中检索数据。可以指定列、使用 WHERE 过滤、ORDER BY 排序。",
          keyPoints: ["SELECT 选择列", "WHERE 过滤行", "ORDER BY 排序", "LIMIT 限制结果数"],
          codeExample: `-- 基础查询
SELECT name, age FROM users WHERE age > 18;

-- 排序和限制
SELECT * FROM products ORDER BY price DESC LIMIT 10;

-- 别名
SELECT name AS 用户名, age AS 年龄 FROM users;`,
          exercise: { question: "哪个子句用于过滤查询结果？", options: ["SELECT", "WHERE", "ORDER BY", "GROUP BY"], correctIndex: 1, explanation: "WHERE 子句用于指定过滤条件，只返回满足条件的行。" },
        },
      },
      {
        id: "sql-join",
        title: "JOIN 连接",
        description: "多表连接查询",
        category: "核心",
        icon: "🔗",
        difficulty: "intermediate",
        position: { x: 550, y: 80 },
        content: {
          explanation: "JOIN 用于合并两个或多个表中的数据。INNER JOIN 返回匹配行，LEFT JOIN 返回左表所有行，RIGHT JOIN 返回右表所有行。",
          keyPoints: ["INNER JOIN 返回匹配行", "LEFT JOIN 保留左表所有行", "RIGHT JOIN 保留右表所有行", "FULL JOIN 返回所有行"],
          codeExample: `-- INNER JOIN
SELECT orders.id, users.name
FROM orders
INNER JOIN users ON orders.user_id = users.id;

-- LEFT JOIN
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON users.id = orders.user_id;`,
          exercise: { question: "LEFT JOIN 会返回哪些数据？", options: ["仅匹配行", "左表所有行", "右表所有行", "两表所有行"], correctIndex: 1, explanation: "LEFT JOIN 返回左表的所有行，即使右表中没有匹配的行（此时右表列为 NULL）。" },
        },
      },
      {
        id: "sql-aggregate",
        title: "聚合函数",
        description: "GROUP BY 和聚合计算",
        category: "核心",
        icon: "📊",
        difficulty: "intermediate",
        position: { x: 850, y: 80 },
        content: {
          explanation: "聚合函数对一组值执行计算并返回单个值。GROUP BY 将数据分组，HAVING 对分组结果进行过滤。",
          keyPoints: ["COUNT 计数", "SUM 求和", "AVG 平均值", "GROUP BY 分组", "HAVING 过滤分组"],
          codeExample: `-- 聚合查询
SELECT department, COUNT(*) as count, AVG(salary) as avg_salary
FROM employees
GROUP BY department
HAVING AVG(salary) > 50000;`,
          exercise: { question: "HAVING 和 WHERE 的区别是什么？", options: ["没有区别", "HAVING 过滤分组，WHERE 过滤行", "HAVING 更快", "WHERE 更安全"], correctIndex: 1, explanation: "WHERE 在分组前过滤行，HAVING 在分组后过滤分组结果。" },
        },
      },
      {
        id: "sql-subquery",
        title: "子查询",
        description: "嵌套查询和高级用法",
        category: "进阶",
        icon: "🎯",
        difficulty: "advanced",
        position: { x: 200, y: 300 },
        content: {
          explanation: "子查询是嵌套在其他查询中的查询。可以在 SELECT、FROM、WHERE 中使用。相关子查询依赖外部查询的值。",
          keyPoints: ["标量子查询返回单个值", "行子查询返回一行", "表子查询返回多行多列", "EXISTS 检查存在性"],
          codeExample: `-- WHERE 中的子查询
SELECT name FROM users
WHERE id IN (SELECT user_id FROM orders WHERE total > 100);

-- EXISTS 子查询
SELECT name FROM users u
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);`,
          exercise: { question: "EXISTS 子查询返回什么？", options: ["具体数据", "布尔值", "数字", "字符串"], correctIndex: 1, explanation: "EXISTS 检查子查询是否返回任何行，返回 TRUE 或 FALSE。" },
        },
      },
      {
        id: "sql-index",
        title: "索引与优化",
        description: "查询性能优化",
        category: "高级",
        icon: "⚡",
        difficulty: "advanced",
        position: { x: 500, y: 300 },
        content: {
          explanation: "索引是提高查询性能的关键。B-tree 索引适合范围查询，Hash 索引适合等值查询。EXPLAIN 分析查询执行计划。",
          keyPoints: ["索引加速查询但减慢写入", "B-tree 是最常用的索引类型", "EXPLAIN 分析执行计划", "避免索引失效的情况"],
          codeExample: `-- 创建索引
CREATE INDEX idx_user_email ON users(email);

-- 复合索引
CREATE INDEX idx_name_age ON users(name, age);

-- 分析查询
EXPLAIN SELECT * FROM users WHERE email = 'test@example.com';`,
          exercise: { question: "索引的主要作用是什么？", options: ["减少存储空间", "提高查询速度", "保证数据安全", "简化SQL语法"], correctIndex: 1, explanation: "索引通过创建数据的有序结构，大大加速了数据检索速度。" },
        },
      },
    ],
    edges: [
      { from: "sql-select", to: "sql-join" },
      { from: "sql-select", to: "sql-aggregate" },
      { from: "sql-join", to: "sql-subquery" },
      { from: "sql-aggregate", to: "sql-subquery" },
      { from: "sql-subquery", to: "sql-index" },
      { from: "sql-join", to: "sql-index" },
    ],
  },
  {
    id: "math",
    name: "数学",
    description: "从基础代数到高等数学的知识体系",
    icon: "📐",
    color: "#F59E0B",
    gradient: "from-amber-400 to-orange-500",
    nodes: [
      {
        id: "math-algebra",
        title: "代数基础",
        description: "方程、不等式和函数",
        category: "基础",
        icon: "🔢",
        difficulty: "beginner",
        position: { x: 250, y: 80 },
        content: {
          explanation: "代数是数学的基础分支，研究符号和运算规则。方程求解、函数概念和不等式是代数的核心内容。",
          keyPoints: ["一元二次方程求解", "函数的定义和性质", "不等式的解法", "因式分解"],
          codeExample: `# Python 求解方程
import sympy as sp

x = sp.Symbol('x')
equation = x**2 - 5*x + 6
solutions = sp.solve(equation, x)
print(solutions)  # [2, 3]`,
          exercise: { question: "一元二次方程 ax²+bx+c=0 的判别式是？", options: ["b²-4ac", "b²+4ac", "4ac-b²", "a²-4bc"], correctIndex: 0, explanation: "判别式 Δ=b²-4ac 决定方程的根的性质：Δ>0两个实根，Δ=0一个实根，Δ<0无实根。" },
        },
      },
      {
        id: "math-calculus",
        title: "微积分",
        description: "导数和积分",
        category: "进阶",
        icon: "📈",
        difficulty: "intermediate",
        position: { x: 550, y: 80 },
        content: {
          explanation: "微积分研究变化率和累积量。导数描述函数的变化率，积分是导数的逆运算，用于计算面积和累积量。",
          keyPoints: ["导数的几何意义是切线斜率", "积分计算面积", "微积分基本定理", "链式法则"],
          codeExample: `# 导数和积分
import sympy as sp

x = sp.Symbol('x')
f = x**3 + 2*x

# 求导
df = sp.diff(f, x)  # 3*x**2 + 2

# 积分
integral = sp.integrate(f, x)  # x**4/4 + x**2`,
          exercise: { question: "f(x)=x² 的导数 f'(x) 是什么？", options: ["x", "2x", "x²", "2x²"], correctIndex: 1, explanation: "使用幂法则：f(x)=xⁿ 的导数是 f'(x)=n·xⁿ⁻¹，所以 f(x)=x² 的导数是 2x。" },
        },
      },
      {
        id: "math-linear",
        title: "线性代数",
        description: "矩阵和向量",
        category: "进阶",
        icon: "📊",
        difficulty: "intermediate",
        position: { x: 850, y: 80 },
        content: {
          explanation: "线性代数研究向量空间和线性变换。矩阵运算是其核心内容，在计算机图形学、机器学习等领域有广泛应用。",
          keyPoints: ["矩阵加法和乘法", "行列式和逆矩阵", "特征值和特征向量", "向量空间"],
          codeExample: `import numpy as np

# 矩阵运算
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

# 矩阵乘法
C = A @ B

# 求逆矩阵
A_inv = np.linalg.inv(A)

# 特征值分解
eigenvalues, eigenvectors = np.linalg.eig(A)`,
          exercise: { question: "2×2 矩阵的行列式如何计算？", options: ["ad+bc", "ad-bc", "ab-cd", "ac-bd"], correctIndex: 1, explanation: "2×2 矩阵 [[a,b],[c,d]] 的行列式为 ad-bc。" },
        },
      },
      {
        id: "math-probability",
        title: "概率论",
        description: "概率和随机变量",
        category: "进阶",
        icon: "🎲",
        difficulty: "intermediate",
        position: { x: 300, y: 300 },
        content: {
          explanation: "概率论研究随机现象的规律性。条件概率、贝叶斯定理和常见概率分布是概率论的核心内容。",
          keyPoints: ["条件概率和独立性", "贝叶斯定理", "常见概率分布", "期望和方差"],
          codeExample: `import numpy as np

# 模拟掷骰子
rolls = np.random.randint(1, 7, size=10000)
prob_6 = np.mean(rolls == 6)
print(f"P(6) ≈ {prob_6:.3f}")  # ≈0.167

# 正态分布
samples = np.random.normal(0, 1, 10000)
print(f"均值: {samples.mean():.3f}")`,
          exercise: { question: "掷一个公平骰子，得到6的概率是多少？", options: ["1/2", "1/4", "1/6", "1/8"], correctIndex: 2, explanation: "公平骰子有6个面，每个面等可能出现，所以得到6的概率是 1/6。" },
        },
      },
      {
        id: "math-stats",
        title: "统计学",
        description: "描述统计和推断统计",
        category: "高级",
        icon: "📉",
        difficulty: "advanced",
        position: { x: 600, y: 300 },
        content: {
          explanation: "统计学是数据分析的基础。描述统计总结数据特征，推断统计从样本推断总体。假设检验和置信区间是统计推断的核心工具。",
          keyPoints: ["均值、中位数、众数", "标准差和方差", "假设检验", "置信区间"],
          codeExample: `import numpy as np
from scipy import stats

data = [23, 25, 28, 30, 32, 35, 38, 40, 42, 45]

# 描述统计
print(f"均值: {np.mean(data):.1f}")
print(f"标准差: {np.std(data):.1f}")

# t 检验
t_stat, p_value = stats.ttest_1samp(data, 30)
print(f"p值: {p_value:.4f}")`,
          exercise: { question: "标准差衡量的是什么？", options: ["数据的中心位置", "数据的离散程度", "数据的最大值", "数据的个数"], correctIndex: 1, explanation: "标准差衡量数据点相对于均值的离散程度，标准差越大说明数据越分散。" },
        },
      },
    ],
    edges: [
      { from: "math-algebra", to: "math-calculus" },
      { from: "math-algebra", to: "math-linear" },
      { from: "math-calculus", to: "math-probability" },
      { from: "math-linear", to: "math-stats" },
      { from: "math-probability", to: "math-stats" },
      { from: "math-calculus", to: "math-stats" },
    ],
  },
];
