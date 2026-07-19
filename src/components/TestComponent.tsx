import React from 'react';

const TestComponent: React.FC = () => {
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#f0f0f0', 
      margin: '20px',
      borderRadius: '8px',
      textAlign: 'center'
    }}>
      <h1 style={{ color: '#333', marginBottom: '10px' }}>PathPilot AI 测试页面</h1>
      <p style={{ color: '#666' }}>如果你能看到这个文字，说明React应用正在运行。</p>
      <button 
        onClick={() => alert('按钮点击成功！')}
        style={{
          padding: '10px 20px',
          backgroundColor: '#007AFF',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        测试按钮
      </button>
    </div>
  );
};

export default TestComponent;