import { useRef, useState } from 'react';
import html2pdf from 'html2pdf.js';
import Resume from './Resume';
import './App.css';

function App() {
  const resumeRef = useRef();
  const [isGenerating, setIsGenerating] = useState(false);

  const downloadPDF = async () => {
    try {
      setIsGenerating(true);
      console.log('开始生成 PDF...');
      
      const element = resumeRef.current;
      if (!element) {
        console.error('找不到简历元素');
        return;
      }

      const opt = {
        margin: 0,
        filename: '张臻昊-智能合约工程师简历.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff'
        },
        jsPDF: { 
          unit: 'mm', 
          format: 'a4', 
          orientation: 'portrait' 
        }
      };

      console.log('正在转换为 PDF...');
      await html2pdf().set(opt).from(element).save();
      console.log('PDF 保存成功！');
      
    } catch (error) {
      console.error('生成 PDF 时出错:', error);
      alert('生成 PDF 失败: ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      {/* 导出按钮 */}
      <div className="max-w-4xl mx-auto mb-4 flex justify-end">
        <button
          onClick={downloadPDF}
          disabled={isGenerating}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-lg transition-colors duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
            />
          </svg>
          {isGenerating ? '生成中...' : '下载 PDF'}
        </button>
      </div>

      {/* 简历内容 */}
      <div ref={resumeRef}>
        <Resume />
      </div>
    </div>
  );
}

export default App;