import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { FiClock, FiCheckCircle, FiXCircle, FiArrowRight, FiArrowLeft, FiAward, FiBarChart2 } from 'react-icons/fi';

const Quiz: React.FC = () => {
  const { addQuizResult } = useStore();
  const [currentQuiz, setCurrentQuiz] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizResults, setQuizResults] = useState<{ score: number; total: number; correct: number } | null>(null);

  // 模拟测验数据
  const quizzes = [
    {
      id: 'quiz-1',
      title: 'HTML/CSS 基础测验',
      description: '测试你对HTML和CSS基础知识的掌握程度',
      timeLimit: 15, // 分钟
      questions: [
        {
          id: 'q1',
          text: 'HTML中，哪个标签用于创建超链接？',
          options: ['<link>', '<a>', '<href>', '<url>'],
          correctAnswer: 1,
          explanation: '<a>标签用于创建超链接，href属性指定链接地址。'
        },
        {
          id: 'q2',
          text: 'CSS中，如何选择所有class为"example"的元素？',
          options: ['#example', '.example', 'example', '*example'],
          correctAnswer: 1,
          explanation: '在CSS中，使用点号(.)选择class属性。'
        },
        {
          id: 'q3',
          text: '以下哪个CSS属性用于设置元素的外边距？',
          options: ['padding', 'margin', 'border', 'spacing'],
          correctAnswer: 1,
          explanation: 'margin属性用于设置元素的外边距。'
        },
        {
          id: 'q4',
          text: 'HTML5中，哪个元素用于表示导航链接？',
          options: ['<navigation>', '<nav>', '<navigate>', '<links>'],
          correctAnswer: 1,
          explanation: '<nav>元素用于表示导航链接的部分。'
        },
        {
          id: 'q5',
          text: 'CSS中，如何实现圆角效果？',
          options: ['border-style', 'border-radius', 'border-round', 'corner-radius'],
          correctAnswer: 1,
          explanation: 'border-radius属性用于设置元素的圆角效果。'
        }
      ]
    },
    {
      id: 'quiz-2',
      title: 'JavaScript 基础测验',
      description: '测试你对JavaScript基础知识的掌握程度',
      timeLimit: 20,
      questions: [
        {
          id: 'q1',
          text: 'JavaScript中，如何声明一个变量？',
          options: ['var x = 5;', 'variable x = 5;', 'v x = 5;', 'x = 5;'],
          correctAnswer: 0,
          explanation: '使用var、let或const关键字声明变量。'
        },
        {
          id: 'q2',
          text: '以下哪个方法用于向数组末尾添加元素？',
          options: ['push()', 'add()', 'append()', 'insert()'],
          correctAnswer: 0,
          explanation: 'push()方法用于向数组末尾添加一个或多个元素。'
        },
        {
          id: 'q3',
          text: 'JavaScript中，如何获取HTML元素？',
          options: ['document.getElement()', 'document.querySelector()', 'document.findElement()', 'document.select()'],
          correctAnswer: 1,
          explanation: 'querySelector()方法用于获取匹配指定选择器的第一个元素。'
        },
        {
          id: 'q4',
          text: '以下哪个是JavaScript的数据类型？',
          options: ['float', 'double', 'number', 'decimal'],
          correctAnswer: 2,
          explanation: 'JavaScript中有number数据类型，表示数字。'
        },
        {
          id: 'q5',
          text: '如何定义一个函数？',
          options: ['function myFunc() {}', 'def myFunc() {}', 'func myFunc() {}', 'define myFunc() {}'],
          correctAnswer: 0,
          explanation: '使用function关键字定义函数。'
        }
      ]
    }
  ];

  const currentQuizData = quizzes.find(q => q.id === currentQuiz);
  const currentQuestionData = currentQuizData?.questions[currentQuestion];

  // 计时器
  useEffect(() => {
    if (currentQuiz && !quizCompleted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleQuizComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [currentQuiz, quizCompleted, timeLeft]);

  // 开始测验
  const startQuiz = (quizId: string) => {
    const quiz = quizzes.find(q => q.id === quizId);
    if (quiz) {
      setCurrentQuiz(quizId);
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setAnswers(new Array(quiz.questions.length).fill(null));
      setTimeLeft(quiz.timeLimit * 60);
      setQuizCompleted(false);
      setQuizResults(null);
    }
  };

  // 选择答案
  const selectAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  // 下一题
  const nextQuestion = () => {
    if (currentQuestionData && selectedAnswer !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = selectedAnswer;
      setAnswers(newAnswers);

      if (currentQuestion < (currentQuizData?.questions.length || 0) - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        handleQuizComplete();
      }
    }
  };

  // 上一题
  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
      setSelectedAnswer(answers[currentQuestion - 1]);
      setShowResult(false);
    }
  };

  // 显示答案
  const showAnswer = () => {
    setShowResult(true);
  };

  // 完成测验
  const handleQuizComplete = () => {
    if (!currentQuizData) return;

    const finalAnswers = [...answers];
    if (selectedAnswer !== null) {
      finalAnswers[currentQuestion] = selectedAnswer;
    }

    const correctCount = finalAnswers.reduce((count: number, answer, index) => {
      return count + (answer === currentQuizData.questions[index].correctAnswer ? 1 : 0);
    }, 0);

    const score = Math.round((correctCount / currentQuizData.questions.length) * 100);

    setQuizResults({
      score,
      total: currentQuizData.questions.length,
      correct: correctCount
    });

    setQuizCompleted(true);

    // 添加到store
    addQuizResult({
      quizId: currentQuiz || '',
      score,
      totalQuestions: currentQuizData.questions.length,
      correctAnswers: correctCount,
      completedAt: new Date().toISOString(),
      timeSpent: currentQuizData.timeLimit * 60 - timeLeft
    });
  };

  // 重新测验
  const retakeQuiz = () => {
    if (currentQuiz) {
      startQuiz(currentQuiz);
    }
  };

  // 返回测验列表
  const backToQuizList = () => {
    setCurrentQuiz(null);
    setQuizCompleted(false);
    setQuizResults(null);
  };

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // 渲染测验列表
  const renderQuizList = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">阶段测验</h2>
        <p className="text-gray-500">测试你的知识掌握程度，巩固学习成果</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{quiz.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{quiz.description}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FiAward className="text-blue-500" size={24} />
              </div>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <FiClock size={14} />
                <span>{quiz.timeLimit} 分钟</span>
              </div>
              <div className="flex items-center space-x-1 text-sm text-gray-500">
                <FiBarChart2 size={14} />
                <span>{quiz.questions.length} 道题</span>
              </div>
            </div>
            
            <button
              onClick={() => startQuiz(quiz.id)}
              className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              开始测验
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // 渲染测验进行中
  const renderQuizInProgress = () => {
    if (!currentQuizData || !currentQuestionData) return null;

    return (
      <div className="max-w-3xl mx-auto">
        {/* 测验头部 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">{currentQuizData.title}</h2>
            <div className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-full">
              <FiClock size={16} className="text-gray-500" />
              <span className="font-mono text-gray-700">{formatTime(timeLeft)}</span>
            </div>
          </div>
          
          {/* 进度条 */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / currentQuizData.questions.length) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>问题 {currentQuestion + 1} / {currentQuizData.questions.length}</span>
            <span>{Math.round(((currentQuestion + 1) / currentQuizData.questions.length) * 100)}% 完成</span>
          </div>
        </div>

        {/* 问题 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
          <h3 className="text-lg font-medium text-gray-800 mb-6">{currentQuestionData.text}</h3>
          
          <div className="space-y-3">
            {currentQuestionData.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestionData.correctAnswer;
              const showCorrect = showResult && isCorrect;
              const showIncorrect = showResult && isSelected && !isCorrect;
              
              return (
                <button
                  key={index}
                  onClick={() => !showResult && selectAnswer(index)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    showCorrect
                      ? 'border-green-500 bg-green-50'
                      : showIncorrect
                        ? 'border-red-500 bg-red-50'
                        : isSelected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      showCorrect
                        ? 'bg-green-500 text-white'
                        : showIncorrect
                          ? 'bg-red-500 text-white'
                          : isSelected
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                    }`}>
                      {showCorrect ? (
                        <FiCheckCircle size={16} />
                      ) : showIncorrect ? (
                        <FiXCircle size={16} />
                      ) : (
                        <span className="font-medium">{String.fromCharCode(65 + index)}</span>
                      )}
                    </div>
                    <span className={`font-medium ${
                      showCorrect ? 'text-green-800' : showIncorrect ? 'text-red-800' : 'text-gray-800'
                    }`}>
                      {option}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 答案解释 */}
          {showResult && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <FiAward className="text-blue-500" size={18} />
                <span className="font-medium text-blue-800">解释</span>
              </div>
              <p className="text-blue-700 text-sm">{currentQuestionData.explanation}</p>
            </div>
          )}
        </div>

        {/* 操作按钮 */}
        <div className="flex justify-between">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              currentQuestion === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiArrowLeft size={18} />
            <span>上一题</span>
          </button>
          
          <div className="flex space-x-3">
            {!showResult && selectedAnswer !== null && (
              <button
                onClick={showAnswer}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                查看答案
              </button>
            )}
            
            <button
              onClick={nextQuestion}
              disabled={selectedAnswer === null}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium ${
                selectedAnswer === null
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              <span>{currentQuestion === (currentQuizData.questions.length - 1) ? '完成测验' : '下一题'}</span>
              <FiArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // 渲染测验结果
  const renderQuizResults = () => {
    if (!quizResults || !currentQuizData) return null;

    const percentage = quizResults.score;
    const isPassed = percentage >= 70;

    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 mb-6">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${
            isPassed ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {isPassed ? (
              <FiCheckCircle className="text-green-500" size={48} />
            ) : (
              <FiXCircle className="text-red-500" size={48} />
            )}
          </div>
          
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {isPassed ? '恭喜通过！' : '继续努力！'}
          </h2>
          <p className="text-gray-500 mb-6">
            {isPassed 
              ? '你已经成功通过了本次测验，继续加油！'
              : '不要灰心，复习相关知识后可以再次尝试。'}
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-3xl font-bold text-blue-600">{percentage}%</div>
              <div className="text-sm text-gray-500">得分</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-3xl font-bold text-green-600">{quizResults.correct}</div>
              <div className="text-sm text-gray-500">正确</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-3xl font-bold text-red-600">{quizResults.total - quizResults.correct}</div>
              <div className="text-sm text-gray-500">错误</div>
            </div>
          </div>
          
          <div className="flex justify-center space-x-4">
            <button
              onClick={retakeQuiz}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
            >
              重新测验
            </button>
            <button
              onClick={backToQuizList}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
            >
              返回测验列表
            </button>
          </div>
        </div>
        
        {/* 答案回顾 */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">答案回顾</h3>
          <div className="space-y-4">
            {currentQuizData.questions.map((question, index) => {
              const userAnswer = answers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-1 ${
                      isCorrect ? 'bg-green-500' : 'bg-red-500'
                    }`}>
                      {isCorrect ? (
                        <FiCheckCircle className="text-white" size={14} />
                      ) : (
                        <FiXCircle className="text-white" size={14} />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 mb-2">{question.text}</p>
                      <div className="text-sm text-gray-600">
                        <p>你的答案: {userAnswer !== null ? question.options[userAnswer] : '未作答'}</p>
                        {!isCorrect && (
                          <p className="text-green-600">正确答案: {question.options[question.correctAnswer]}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full">
      {!currentQuiz ? renderQuizList() : quizCompleted ? renderQuizResults() : renderQuizInProgress()}
    </div>
  );
};

export default Quiz;