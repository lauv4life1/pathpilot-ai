import React, { useState } from 'react';
import { useStore } from '../store';
import { careers, levels, dailyHoursOptions } from '../data/careers';
import { FiArrowRight, FiCheck, FiCalendar, FiClock, FiTarget, FiUser, FiArrowLeft } from 'react-icons/fi';

const UserInputForm: React.FC = () => {
  const { setUserInput, generateLearningPath } = useStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    targetCareer: '',
    currentLevel: 'beginner' as 'beginner' | 'intermediate' | 'advanced',
    dailyHours: 2,
    targetDate: '',
  });

  const handleCareerSelect = (careerId: string) => {
    setFormData({ ...formData, targetCareer: careerId });
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // 提交表单
      setUserInput(formData);
      generateLearningPath();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1: return formData.targetCareer !== '';
      case 2: return true;
      case 3: return true;
      case 4: return formData.targetDate !== '';
      default: return false;
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">选择你的目标职业</h2>
        <p className="text-gray-500">选择你想要学习的职业方向，我们将为你生成专属学习路线</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {careers.map((career) => (
          <button
            key={career.id}
            onClick={() => handleCareerSelect(career.id)}
            className={`p-6 rounded-xl border-2 transition-all duration-200 text-left ${
              formData.targetCareer === career.id
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-start space-x-4">
              <div className="text-3xl">{career.icon}</div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 text-lg">{career.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{career.description}</p>
                <div className="flex items-center space-x-4 mt-3">
                  <span className="text-sm text-green-600 font-medium">{career.averageSalary}</span>
                  <span className="text-sm text-blue-600">增长 {career.growthRate}</span>
                </div>
              </div>
              {formData.targetCareer === career.id && (
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <FiCheck className="text-white" size={14} />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">评估你的当前水平</h2>
        <p className="text-gray-500">选择最符合你当前编程经验的级别</p>
      </div>
      
      <div className="space-y-4">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => setFormData({ ...formData, currentLevel: level.id as any })}
            className={`w-full p-6 rounded-xl border-2 transition-all duration-200 text-left ${
              formData.currentLevel === level.id
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                formData.currentLevel === level.id ? 'bg-blue-500' : 'bg-gray-200'
              }`}>
                <FiUser className={formData.currentLevel === level.id ? 'text-white' : 'text-gray-500'} size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{level.label}</h3>
                <p className="text-gray-500 text-sm">{level.description}</p>
              </div>
              {formData.currentLevel === level.id && (
                <div className="ml-auto w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <FiCheck className="text-white" size={14} />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">设置每日学习时间</h2>
        <p className="text-gray-500">选择你每天可以投入的学习时间</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dailyHoursOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setFormData({ ...formData, dailyHours: option.value })}
            className={`p-6 rounded-xl border-2 transition-all duration-200 text-left ${
              formData.dailyHours === option.value
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                formData.dailyHours === option.value ? 'bg-blue-500' : 'bg-gray-200'
              }`}>
                <FiClock className={formData.dailyHours === option.value ? 'text-white' : 'text-gray-500'} size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{option.label}</h3>
                <p className="text-gray-500 text-sm">{option.description}</p>
              </div>
              {formData.dailyHours === option.value && (
                <div className="ml-auto w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <FiCheck className="text-white" size={14} />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">设定目标完成日期</h2>
        <p className="text-gray-500">选择你希望完成学习的目标日期</p>
      </div>
      
      <div className="max-w-md mx-auto">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiCalendar className="text-gray-400" size={20} />
          </div>
          <input
            type="date"
            value={formData.targetDate}
            onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
            min={new Date().toISOString().split('T')[0]}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <FiTarget className="text-blue-500" size={20} />
            <span className="font-medium text-blue-800">学习计划预览</span>
          </div>
          <p className="text-blue-600 mt-2 text-sm">
            基于你的选择，我们将为你生成一个为期 {formData.targetCareer === 'ai-engineer' ? '28' : '24'} 周的学习计划，
            每天学习 {formData.dailyHours} 小时。
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* 进度条 - Apple风格 */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4].map((stepNumber) => (
            <div key={stepNumber} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                step >= stepNumber ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > stepNumber ? <FiCheck size={16} /> : stepNumber}
              </div>
              {stepNumber < 4 && (
                <div className={`w-16 h-1 mx-2 transition-all duration-300 ${
                  step > stepNumber ? 'bg-blue-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>选择职业</span>
          <span>当前水平</span>
          <span>学习时间</span>
          <span>目标日期</span>
        </div>
      </div>

      {/* 表单内容 - Notion风格 */}
      <div className="bg-white rounded-2xl shadow-linear-lg border border-gray-200 p-8 animate-fade-in">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}

        {/* 按钮 - Linear风格 */}
        <div className="flex justify-between mt-8">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              step === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiArrowLeft size={18} />
            <span>上一步</span>
          </button>
          
          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              isStepValid()
                ? 'bg-blue-500 text-white hover:bg-blue-600 shadow-md hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>{step === 4 ? '生成学习路线' : '下一步'}</span>
            <FiArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserInputForm;