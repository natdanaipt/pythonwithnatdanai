import React, { useState } from 'react';
import { 
  BookOpen, 
  Video, 
  HelpCircle, 
  Award, 
  CheckCircle, 
  Lock, 
  Terminal, 
  Sparkles,
  ChevronRight,
  RefreshCw,
  FileText
} from 'lucide-react';
import Swal from 'sweetalert2';
import { LessonTab, WorksheetQuestion } from '../types';
import { WORKSHEET_TABS } from '../data';

interface ContentScreenProps {
  completedTabs: number[];
  onTabComplete: (tabId: number) => void;
  onAllCompleted: () => void;
}

export default function ContentScreen({ 
  completedTabs, 
  onTabComplete,
  onAllCompleted 
}: ContentScreenProps) {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [worksheetAnswers, setWorksheetAnswers] = useState<Record<string, string>>({});
  const [worksheetFeedback, setWorksheetFeedback] = useState<Record<string, { isCorrect: boolean; show: boolean }>>({});

  // Helper to check if a tab is unlocked
  // Tab 1 is always unlocked. Other tabs are unlocked if the preceding tab is completed.
  const isTabUnlocked = (tabId: number): boolean => {
    if (tabId === 1) return true;
    return completedTabs.includes(tabId - 1);
  };

  const handleTabClick = (tabId: number) => {
    if (isTabUnlocked(tabId)) {
      setActiveTab(tabId);
    } else {
      Swal.fire({
        icon: 'info',
        title: 'ส่วนนี้ยังไม่ปลดล็อก',
        text: 'ขออภัย นักศึกษาต้องศึกษาและทำกิจกรรมในแท็บก่อนหน้านี้ให้สำเร็จก่อน จึงจะผ่านไปยังส่วนถัดไปได้',
        confirmButtonColor: '#3b82f6'
      });
    }
  };

  const handleWorksheetOptionSelect = (qId: string, option: string) => {
    setWorksheetAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const submitWorksheet = (tabId: number, questions: WorksheetQuestion[]) => {
    let allCorrect = true;
    const newFeedback: Record<string, { isCorrect: boolean; show: boolean }> = {};

    questions.forEach(q => {
      const userAnswer = worksheetAnswers[q.id];
      const isCorrect = userAnswer === q.correctAnswer;
      newFeedback[q.id] = { isCorrect, show: true };
      if (!isCorrect) allCorrect = false;
    });

    setWorksheetFeedback(prev => ({ ...prev, ...newFeedback }));

    if (allCorrect) {
      onTabComplete(tabId);
      Swal.fire({
        icon: 'success',
        title: 'ผ่านการประเมินใบงานย่อย!',
        text: 'ยอดเยี่ยมมาก! คุณตอบคำถามได้ถูกต้องครบถ้วนและทำความเข้าใจใบงานสำเร็จ ปลดล็อกเนื้อหาบทเรียนส่วนถัดไปเรียบร้อยแล้ว',
        confirmButtonColor: '#10b981'
      });

      // Check if all tabs completed
      const nextTabId = tabId + 1;
      if (nextTabId > 8) {
        onAllCompleted();
      } else if (isTabUnlocked(nextTabId)) {
        setActiveTab(nextTabId);
      }
    } else {
      Swal.fire({
        icon: 'error',
        title: 'คะแนนยังไม่ผ่านเกณฑ์',
        text: 'มีบางข้อที่นักศึกษาตอบไม่ถูกต้อง ลองทบทวนเนื้อหาบทเรียนด้านบนอีกครั้ง แล้วส่งคำตอบใหม่อีกครั้งนะสู้ ๆ!',
        confirmButtonColor: '#ef4444'
      });
    }
  };

  const markTabRead = (tabId: number) => {
    onTabComplete(tabId);
    Swal.fire({
      icon: 'success',
      title: 'บันทึกการเรียนรู้สำเร็จ!',
      text: 'คุณศึกษาเนื้อหาส่วนนี้เรียบร้อยแล้ว ได้รับการปลดล็อกบทเรียนบทถัดไป',
      timer: 1500,
      showConfirmButton: false
    });

    const nextTabId = tabId + 1;
    if (nextTabId > 8) {
      onAllCompleted();
    } else {
      setActiveTab(nextTabId);
    }
  };

  // Define tab specifications
  const tabsList = [
    { id: 1, title: 'หน้าที่และคุณลักษณะ', icon: BookOpen, tag: 'หน้าที่และคุณลักษณะของภาษาไพทอน' },
    { id: 2, title: 'วิดีโอแนะนำภาษา', icon: Video, tag: 'สื่อการสอน: ติดตั้งเครื่องมือไพทอน' },
    { id: 3, title: 'ขั้นตอนการติดตั้ง', icon: FileText, tag: 'การติดตั้งตัวแปลภาษาและ IDE' },
    { id: 4, title: 'โครงสร้างไวยากรณ์', icon: Terminal, tag: 'ไวยากรณ์และการคอมเมนต์เบื้องต้น' },
    { id: 5, title: 'ฟังก์ชัน print()', icon: FileText, tag: 'การแสดงผลข้อมูลด้วยคำสั่ง print()' },
    { id: 6, title: 'รัน Hello World', icon: Terminal, tag: 'การเขียนโปรแกรมแรก Hello World' },
    { id: 7, title: 'วิดีโอทดสอบรันโค้ด', icon: Video, tag: 'สื่อการสอน: สร้างโปรแกรม Hello World' },
    { id: 8, title: 'สรุปหน่วยเรียนรู้', icon: Award, tag: 'สรุปบทเรียนและประเมินผล' }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-2 sm:p-4 md:p-6 font-sans text-white">
      {/* 8-Tab Horizontal Navigation Container */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-2">
          📖 สื่อและเนื้อหาบทเรียนออนไลน์ (Unit 1 Learning Hub)
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm font-medium">
          จัดลำดับการเรียนรู้จากระดับพื้นฐานไปยังขั้นประยุกต์ใช้งานจริง (นักศึกษาต้องผ่านการเรียนตามลำดับห้ามข้ามขั้นตอน)
        </p>
 
        {/* Tab Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5 mt-5">
          {tabsList.map((tab) => {
            const Icon = tab.icon;
            const isCompleted = completedTabs.includes(tab.id);
            const isUnlocked = isTabUnlocked(tab.id);
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`
                  relative flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all cursor-pointer group hover:scale-[1.03] min-h-[90px]
                  ${isActive 
                    ? 'bg-blue-600/20 border-blue-500 text-cyan-300 shadow-md shadow-cyan-500/10' 
                    : isCompleted
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : isUnlocked
                    ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    : 'bg-white/5 border-white/5 text-gray-600 cursor-not-allowed opacity-40'
                  }
                `}
              >
                {/* Lock Overlay or check badge */}
                {!isUnlocked && (
                  <div className="absolute top-1.5 right-1.5">
                    <Lock className="w-3 h-3 text-gray-600" />
                  </div>
                )}
                {isCompleted && !isActive && (
                  <div className="absolute top-1.5 right-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full p-0.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400 fill-current" />
                  </div>
                )}

                <Icon className={`w-5 h-5 mb-1.5 ${isActive ? 'text-cyan-400' : isCompleted ? 'text-emerald-400' : 'text-gray-400'}`} />
                <span className="text-[10px] sm:text-xs font-bold block leading-snug">
                  แท็บ {tab.id}
                </span>
                <span className="text-[9px] text-gray-400 truncate w-full mt-0.5">
                  {tab.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Content Block */}
      <div className="glass-panel rounded-[32px] p-6 sm:p-8 border border-white/10 shadow-2xl relative min-h-[400px]">
        {/* Dynamic header of current studied section */}
        <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
          <span className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-cyan-300 border border-white/10 text-xs font-bold rounded-full uppercase">
            แท็บการเรียนรู้ที่ {activeTab}
          </span>
          <ChevronRight className="w-4 h-4 text-gray-500" />
          <h3 className="text-base sm:text-lg font-bold text-white">
            {tabsList[activeTab - 1].tag}
          </h3>
        </div>

        {/* Tab 1 Content details */}
        {activeTab === 1 && (
          <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
            <p className="indent-8 text-justify leading-relaxed text-gray-200">
              <strong className="text-white text-lg font-bold">ภาษาไพทอน (Python)</strong> เป็นภาษาโปรแกรมคอมพิวเตอร์ระดับสูง (High-level Language) ที่ถูกพัฒนาและคิดค้นขึ้นมาโดย <span className="text-cyan-400 font-semibold">Guido van Rossum</span> ในปี ค.ศ. 1991 โดยมีเป้าหมายหลักให้เป็นภาษาที่มีไวยากรณ์เรียบง่าย ไม่ซับซ้อน ตัวโค้ดอ่านง่ายใกล้เคียงกับประโยคภาษาอังกฤษ ทำให้นักพัฒนาสามารถเขียนโค้ดได้กระชับและใช้เวลาน้อยลงในการแก้ปัญหาระบบงานคอมพิวเตอร์ต่าง ๆ
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-colors">
                <h4 className="font-bold text-cyan-300 text-sm flex items-center gap-2 mb-3">
                  <span className="bg-cyan-500/10 p-1.5 rounded-xl text-cyan-400">✨</span>
                  คุณลักษณะเด่นของภาษาไพทอน
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm list-disc pl-4 text-gray-400 leading-relaxed font-medium">
                  <li><strong className="text-gray-200 font-semibold">ไวยากรณ์เรียบง่าย (Simple Syntax)</strong>: เขียนโค้ดสั้นและตรงประเด็น ไม่จำเป็นต้องพึ่งรูปแบบและวงเล็บที่วุ่นวาย</li>
                  <li><strong className="text-gray-200 font-semibold">เป็นอินเตอร์พรีเตอร์ (Interpreted Language)</strong>: มีระบบแปลคำสั่งทีละบรรทัดแล้วรันได้ทันที ช่วยลดขั้นตอนการคอมไพล์ไฟล์</li>
                  <li><strong className="text-gray-200 font-semibold">ทำงานได้ข้ามระบบ (Cross-platform)</strong>: สามารถนำไปใช้งานได้ทั้งระบบ Windows, macOS และ Linux</li>
                  <li><strong className="text-gray-200 font-semibold">มีชุมชนและไลบรารีขนาดใหญ่</strong>: ค้นหาความช่วยเหลือและตัวอย่างโค้ดมาประยุกต์ใช้ในอาชีพได้ง่ายมาก</li>
                </ul>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-colors">
                <h4 className="font-bold text-emerald-300 text-sm flex items-center gap-2 mb-3">
                  <span className="bg-emerald-500/10 p-1.5 rounded-xl text-emerald-400">🚀</span>
                  การประยุกต์ใช้งานในสายงานวิชาชีพ
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm list-disc pl-4 text-gray-400 leading-relaxed font-medium">
                  <li><strong className="text-gray-200 font-semibold">พัฒนาเว็บแอปพลิเคชัน (Web Development)</strong>: ทำงานร่วมกับ Django หรือ Flask backend ได้ดี</li>
                  <li><strong className="text-gray-200 font-semibold">การวิเคราะห์ข้อมูล (Data Science)</strong>: ใช้ในการคำนวณและทำแผนภาพสถิติด้วย Pandas, NumPy</li>
                  <li><strong className="text-gray-200 font-semibold">ระบบปัญญาประดิษฐ์ (AI / ML)</strong>: รองรับไลบรารีวิเคราะห์ขั้นสูงอย่าง TensorFlow และ PyTorch</li>
                  <li><strong className="text-gray-200 font-semibold">ระบบอัตโนมัติ (Automation Script)</strong>: เขียนสคริปต์ช่วยประมวลผลงานพิมพ์หรือควบคุม IoT</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-center">
              <button
                onClick={() => markTabRead(1)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-2xl hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-cyan-500/10 hover:scale-[1.01] transition-all cursor-pointer inline-flex items-center gap-2 text-sm"
              >
                <span>บันทึกความเข้าใจ และผ่านไปยังส่วนถัดไป</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 2 Content (Introduction Video) */}
        {activeTab === 2 && (
          <div className="space-y-6 text-white font-sans">
            <div className="text-center max-w-xl mx-auto mb-4">
              <h4 className="font-bold text-lg text-cyan-300 mb-1">🎥 สื่อวิดีโอเสริมการเรียนรู้วิชาไพทอน (ตอนที่ 1)</h4>
              <p className="text-xs text-gray-400 font-medium">ให้นักศึกษาศึกษาขั้นตอนความเข้าใจและการเตรียมเครื่องมือจากสื่อวิดีโอนี้</p>
            </div>

            {/* Video Player Box */}
            <div className="aspect-video w-full max-w-3xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-xl bg-black">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/Jw3h06aIHYk?list=PLcLc3KmtwXNRhXfBf6R46j5CU9Fy2qUSs"
                title="Python Programming Introduction"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>

            <div className="text-center mt-3">
              <a 
                href="https://www.youtube.com/watch?v=Jw3h06aIHYk&list=PLcLc3KmtwXNRhXfBf6R46j5CU9Fy2qUSs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 underline font-medium"
              >
                <span>เปิดดูวิดีโอนี้โดยตรงบน YouTube (เพลย์ลิสต์บทเรียนแนะนำภาษา) ↗</span>
              </a>
            </div>

            <div className="pt-6 border-t border-white/10 text-center">
              <button
                onClick={() => markTabRead(2)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-2xl hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-cyan-500/10 hover:scale-[1.01] transition-all cursor-pointer inline-flex items-center gap-2 text-sm"
              >
                <span>รับชมวิดีโอเรียบร้อยแล้ว ผ่านไปยังส่วนถัดไป</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 3 Content (Installation Steps & Worksheet) */}
        {activeTab === 3 && (
          <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed">
            <h4 className="text-white font-bold text-base border-b border-white/10 pb-2">📂 ขั้นตอนดาวน์โหลดและตรวจความถูกต้องในการติดตั้งตัวแปลภาษา</h4>
            <div className="space-y-4">
              <p className="indent-8 text-justify text-gray-200">
                ในการเริ่มต้นเขียนภาษาไพทอนในเครื่องคอมพิวเตอร์ ส่วนสำคัญที่สุดคือการติดตั้ง <span className="text-cyan-400 font-semibold">ตัวแปลภาษา (Interpreter)</span> และโปรแกรมแก้ไขโค้ดที่รวดเร็วเพื่อสร้างสภาพแวดล้อม (IDE)
              </p>
              
              <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
                <p className="font-bold text-white text-sm">🛠️ ลำดับการติดตั้งบนระบบปฏิบัติการ Windows:</p>
                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-gray-400 leading-relaxed font-medium">
                  <li>เข้าไปที่หน้าเว็บไซต์อย่างเป็นทางการ <a href="https://www.python.org" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline hover:text-cyan-300">python.org</a> จากนั้นเลือกเมนู Downloads และดาวน์โหลดตัวติดตั้งล่าสุด</li>
                  <li>ดับเบิลคลิกเปิดไฟล์ติดตั้ง (.exe) ที่ดาวน์โหลดมาเพื่อเริ่มต้น</li>
                  <li><strong className="text-red-400 font-bold bg-red-500/10 px-2.5 py-0.5 rounded-full border border-red-500/20 text-xs">ขั้นตอนสำคัญที่สุด:</strong> ติ๊กเครื่องหมายถูกที่ช่อง <strong className="text-white">"Add Python to PATH"</strong> ที่อยู่แถวล่างสุดเสมอ เพื่อบอกระบบคอมพิวเตอร์ให้รู้จักคำสั่งของภาษาไพทอน</li>
                  <li>คลิกเลือกปุ่ม <strong className="text-white">"Install Now"</strong> แล้วปล่อยให้แถบประมวลผลทำการติดตั้งจนเต็ม จากนั้นกด Close</li>
                </ol>
              </div>

              <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-3">
                <p className="font-bold text-white text-sm">🔍 วิธีตรวจสอบความถูกต้องผ่าน Command Prompt:</p>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  ให้นักศึกษาเปิดหน้าต่าง Command Prompt (หรือ Terminal บนระบบ macOS/Linux) จากนั้นให้พิมพ์คำสั่งภาษาอังกฤษว่า:
                </p>
                <div className="bg-black/40 rounded-xl p-4 font-mono text-cyan-400 text-xs sm:text-sm border border-white/10 flex justify-between items-center">
                  <span>python --version</span>
                  <span className="text-gray-500 text-[10px]"># กด Enter เพื่อดูเวอร์ชัน</span>
                </div>
                <p className="text-xs text-gray-400 font-medium leading-relaxed">
                  หากติดตั้งถูกต้อง ระบบจะแสดงผลคำว่า <span className="text-emerald-400 font-bold">"Python 3.x.x"</span> (หมายเลขเวอร์ชันปัจจุบัน) ถือว่าระบบพร้อมใช้งานสำหรับเขียนโค้ด!
                </p>
              </div>
            </div>

            {/* Interactive Worksheet */}
            {renderWorksheet(3)}
          </div>
        )}


        {/* Tab 4 Content (Syntax Rules & Worksheet) */}
        {activeTab === 4 && (
          <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed">
            <h4 className="text-white font-bold text-base border-b border-slate-800 pb-2">📐 กฎไวยากรณ์โครงสร้างหลักและคอมเมนต์โค้ด</h4>
            <div className="space-y-4">
              <p className="indent-8 text-justify">
                ภาษาไพทอนมีรูปแบบการออกแบบไวยากรณ์เฉพาะตัวที่ต่างจากภาษาซี หรือจาวาสคริปต์ โดยเน้นการเว้นวรรคและการจัดสัดส่วนเพื่อความสวยงามและระเบียบวินัยในการพิมพ์โค้ดของโปรแกรมเมอร์
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-xl">
                  <p className="font-bold text-white text-xs sm:text-sm mb-2 flex items-center gap-1.5 text-cyan-400">
                    <span>1. การเยื้องบรรทัด (Indentation)</span>
                  </p>
                  <p className="text-xs text-gray-400">
                    ไพทอนไม่ใช้วงเล็บปีกกา <code className="text-cyan-300">{`{ }`}</code> เพื่อรวมกลุ่มคำสั่ง แต่จะใช้การเว้นวรรคหรือ <strong>การกดปุ่ม Tab (เยื้องแถว)</strong> เข้าไปเพื่อบอกขอบเขตการทำงานของบล็อกคำสั่ง
                  </p>
                </div>

                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-xl">
                  <p className="font-bold text-white text-xs sm:text-sm mb-2 flex items-center gap-1.5 text-yellow-400">
                    <span>2. การแยกแยะตัวพิมพ์ (Case-sensitive)</span>
                  </p>
                  <p className="text-xs text-gray-400">
                    ไพทอนให้ความสนใจกับขนาดตัวหนังสือพิมพ์เล็ก-พิมพ์ใหญ่ต่างกันอย่างสิ้นเชิง เช่น ตัวแปรที่ตั้งชื่อว่า <code className="text-yellow-300 font-mono">name</code> และ <code className="text-yellow-300 font-mono">NAME</code> จะเป็นตัวแปรคนละตัวกันในระบบความจำ
                  </p>
                </div>

                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-xl">
                  <p className="font-bold text-white text-xs sm:text-sm mb-2 flex items-center gap-1.5 text-emerald-400">
                    <span>3. ไม่จำเป็นต้องมีเซมิโคลอน (;)</span>
                  </p>
                  <p className="text-xs text-gray-400">
                    การพิมพ์คำสั่งในภาษาไพทอนหนึ่งบรรทัด จะสิ้นสุดคำสั่งได้ทันทีที่โปรแกรมเมอร์กดปุ่มขึ้นบรรทัดใหม่ โดยไม่ต้องใส่เครื่องหมายเซมิโคลอน <code className="text-emerald-300">;</code> ปิดบรรทัดให้ยุ่งยาก
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3.5">
                <p className="font-bold text-white text-sm">✍️ วิธีการเขียนหมายเหตุอธิบายการทำงาน (Comment):</p>
                <p className="text-xs sm:text-sm text-gray-400">
                  คอมเมนต์ คือ ข้อความส่วนที่โปรแกรมเมอร์เขียนขึ้นมาเพื่ออธิบายความเข้าใจให้คนอื่นทราบ โดยตัวแปลภาษาไพทอน (Interpreter) จะข้ามส่วนนี้ไปและไม่นำมาประมวลผล แบ่งได้เป็น:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-black/50 p-3 rounded-lg border border-slate-800">
                    <p className="text-xs font-bold text-cyan-300 mb-1">คอมเมนต์แถวเดียว (ใช้สัญลักษณ์ #):</p>
                    <pre className="font-mono text-xs text-slate-400 leading-snug">
{`# นี่คือคอมเมนต์แบบแถวเดียว
name = "ณัฐดนัย"  # ระบุชื่อผู้เรียน`}
                    </pre>
                  </div>

                  <div className="bg-black/50 p-3 rounded-lg border border-slate-800">
                    <p className="text-xs font-bold text-emerald-300 mb-1">คอมเมนต์หลายแถว (ใช้เครื่องหมายอัญประกาศสามตัว):</p>
                    <pre className="font-mono text-xs text-slate-400 leading-snug">
{`"""
นี่คือคอมเมนต์
แบบหลายบรรทัด
ใช้ระบุคู่มือแบบละเอียด
"""`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Worksheet */}
            {renderWorksheet(4)}
          </div>
        )}

        {/* Tab 5 Content (print function & Worksheet) */}
        {activeTab === 5 && (
          <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed">
            <h4 className="text-white font-bold text-base border-b border-slate-800 pb-2">📣 ฟังก์ชันมาตรฐานเพื่อพิมพ์และแสดงผลข้อมูล: print()</h4>
            <div className="space-y-4">
              <p className="indent-8 text-justify">
                ฟังก์ชัน <code className="text-cyan-400 font-mono font-bold bg-slate-900 px-1.5 py-0.5 rounded">print()</code> ถือเป็นคำสั่งพื้นฐานที่สุดชิ้นแรกในการเรียนรู้ภาษาโปรแกรมคอมพิวเตอร์ ทำหน้าที่จัดพิมพ์และแสดงผลข้อความ ตัวเลข หรือแม้แต่การคำนวณออกทางคอนโซลหน้าจอ
              </p>

              <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800 space-y-3.5">
                <p className="font-bold text-white text-sm">✨ พารามิเตอร์เสริมเสริมความสามารถให้กับคำสั่ง print():</p>
                
                <div className="space-y-3.5">
                  <div className="border-l-4 border-cyan-500 pl-3">
                    <p className="text-xs sm:text-sm font-bold text-white"><code className="text-cyan-300 font-mono">sep</code> (Separator - ตัวคั่นระหว่างข้อมูล)</p>
                    <p className="text-xs text-gray-400">ใช้ระบุตัวหนังสือคั่นกลางกรณีที่ส่งข้อมูลมาพิมพ์พร้อมกันหลายค่าแยกด้วยลูกน้ำ (ค่าเริ่มต้นคือเคาะเว้นวรรคหนึ่งครั้ง)</p>
                    <pre className="font-mono text-xs bg-black/60 p-2 rounded mt-1.5 text-gray-400">
{`print("Python", "Programming", sep="-") 
# ผลลัพธ์ที่ได้: Python-Programming`}
                    </pre>
                  </div>

                  <div className="border-l-4 border-emerald-500 pl-3">
                    <p className="text-xs sm:text-sm font-bold text-white"><code className="text-emerald-300 font-mono">end</code> (End Character - อักขระต่อท้ายตอนท้ายสุด)</p>
                    <p className="text-xs text-gray-400">ใช้เปลี่ยนจุดสิ้นสุดหลังจากพิมพ์จบว่าจะให้แสดงอักษรใดต่อ (ค่าเริ่มต้นคือตัวควบคุมการขึ้นบรรทัดใหม่ <code className="text-emerald-400">\n</code>)</p>
                    <pre className="font-mono text-xs bg-black/60 p-2 rounded mt-1.5 text-gray-400">
{`print("บรรทัดที่ 1", end=" * ")
print("บรรทัดที่ 2")
# ผลลัพธ์ที่ได้: บรรทัดที่ 1 * บรรทัดที่ 2`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Worksheet */}
            {renderWorksheet(5)}
          </div>
        )}

        {/* Tab 6 Content (Hello World program & Worksheet) */}
        {activeTab === 6 && (
          <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed">
            <h4 className="text-white font-bold text-base border-b border-slate-800 pb-2">🚀 ขั้นตอนการจัดพิมพ์ เขียน และรันโปรแกรมแรก: Hello World</h4>
            <div className="space-y-4">
              <p className="indent-8 text-justify">
                การสร้างผลงานชิ้นแรกในบทเรียนนี้ จะเป็นการเขียนโปรแกรมทักทายสายอาชีพชื่อดังระดับสากลโลกนั่นคือ <strong className="text-white">Hello, World!</strong> ด้วยขั้นตอนง่าย ๆ ดังนี้:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-xl relative">
                  <span className="absolute top-2.5 right-2.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">1</span>
                  <p className="font-bold text-white text-xs sm:text-sm mb-1.5">เปิดแก้ไขโค้ด</p>
                  <p className="text-xs text-gray-400">เปิดโปรแกรมแก้ไขซอร์สโค้ด เช่น IDLE, VS Code หรือ PyCharm ที่พร้อมทำงาน</p>
                </div>

                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-xl relative">
                  <span className="absolute top-2.5 right-2.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">2</span>
                  <p className="font-bold text-white text-xs sm:text-sm mb-1.5">พิมพ์รหัสคำสั่ง</p>
                  <p className="text-xs text-gray-400 font-mono">พิมพ์คำสั่งแสดงผลดังนี้:<br /><code className="text-cyan-300">print("Hello, World!")</code></p>
                </div>

                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-xl relative">
                  <span className="absolute top-2.5 right-2.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">3</span>
                  <p className="font-bold text-white text-xs sm:text-sm mb-1.5">บันทึกนามสกุล .py</p>
                  <p className="text-xs text-gray-400">บันทึกผลงาน ตั้งชื่อไฟล์เป็นตัวอังกฤษและลงท้ายด้วย <code className="text-yellow-300">.py</code> เสมอ เช่น <code className="text-white">hello.py</code></p>
                </div>

                <div className="bg-slate-900/60 p-4 border border-slate-800 rounded-xl relative">
                  <span className="absolute top-2.5 right-2.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">4</span>
                  <p className="font-bold text-white text-xs sm:text-sm mb-1.5">สั่งประมวลผลโค้ด</p>
                  <p className="text-xs text-gray-400">รันโค้ดผ่านปุ่ม Run ของตัวแก้ไข หรือพิมพ์ <code className="text-emerald-300 font-mono">python hello.py</code> ในคอนโซล</p>
                </div>
              </div>

              <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-800">
                <p className="font-bold text-white text-sm mb-2">🔍 การตรวจสอบจุดบกพร่อง (Debugging) สำหรับมือใหม่:</p>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  หากพบข้อความตัวหนังสือสีแดงแจ้งเตือน Error (ข้อผิดพลาด) ให้ตรวจสอบ 3 จุดประสงค์สำคัญดังนี้:
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-xs text-gray-400">
                  <li>ตรวจตัวหนังสือพิมพ์สะกดคำว่า <code className="text-red-300">print</code> ต้องเขียนด้วยอักษรตัวเล็กทั้งหมด</li>
                  <li>ตรวจเครื่องหมายคำพูด (Double Quote หรือ Single Quote) ต้องครอบข้อความให้สมบูรณ์ครบสองฝั่ง</li>
                  <li>ตรวจดูหน้าบรรทัดว่าไม่มีการเคาะเว้นวรรคที่เกิดจากการเยื้องบรรทัดโดยไม่ตั้งใจ</li>
                </ul>
              </div>
            </div>

            {/* Interactive Worksheet */}
            {renderWorksheet(6)}
          </div>
        )}

        {/* Tab 7 Content (Hello World Video Tutorial) */}
        {activeTab === 7 && (
          <div className="space-y-6 text-white font-sans">
            <div className="text-center max-w-xl mx-auto mb-4">
              <h4 className="font-bold text-lg text-cyan-300 mb-1">🎥 สื่อวิดีโอเสริมการเรียนรู้วิชาไพทอน (ตอนที่ 2)</h4>
              <p className="text-xs text-gray-400">เรียนรู้วิธีการเขียน รันโค้ด Hello World และการแก้ไขข้อบกพร่องพื้นฐานเชิงประยุกต์</p>
            </div>

            {/* Video Player Box */}
            <div className="aspect-video w-full max-w-3xl mx-auto rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-black">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/Z00phjj4u74"
                title="Hello World Code Tutorial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>

            <div className="text-center mt-3">
              <a 
                href="https://www.youtube.com/watch?v=Z00phjj4u74"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 underline font-medium"
              >
                <span>เปิดดูวิดีโอนี้โดยตรงบน YouTube (วิดีโอสาธิตการรันโค้ด Hello World) ↗</span>
              </a>
            </div>

            <div className="pt-6 border-t border-slate-800/80 text-center">
              <button
                onClick={() => markTabRead(7)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-cyan-500/10 hover:scale-[1.02] transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>รับชมสื่อสอนเสริมเรียบร้อยแล้ว ผ่านไปยังส่วนถัดไป</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab 8 Content (Summary of Unit 1) */}
        {activeTab === 8 && (
          <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed">
            <div className="text-center max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400 mx-auto mb-4 float-effect">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">🎉 สรุปภาพรวมและสิ้นสุดหน่วยการเรียนรู้</h3>
              <p className="text-xs text-gray-400 mt-1.5">ขอแสดงความยินดีกับนักศึกษา ปวช. ทุกท่านที่ดำเนินการเรียนรู้ครบทั้ง 8 แหล่งความรู้!</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl max-w-xl mx-auto space-y-3.5">
              <p className="font-bold text-white text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>ทักษะสำคัญที่นักศึกษาได้รับในบทนี้:</span>
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-400 pl-4 list-disc">
                <li><span className="text-gray-300 font-semibold">เข้าใจคุณสมบัติไพทอน</span> ในด้าน Interpreted, high-level</li>
                <li><span className="text-gray-300 font-semibold">ติดตั้งโปรแกรม</span> พร้อมติ๊กตั้ง PATH บน Windows เป็น</li>
                <li><span className="text-gray-300 font-semibold">พิมพ์ระเบียบการเยื้องบล็อก</span> และคอมเมนต์ภาษาเป็น</li>
                <li><span className="text-gray-300 font-semibold">ใช้คำสั่ง print</span> และเสริมพารามิเตอร์ sep, end ถูกต้อง</li>
                <li><span className="text-gray-300 font-semibold">เขียนและรันไฟล์ hello.py</span> บนคอนโซลได้อย่างช่ำชอง</li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-800/80 text-center">
              <button
                onClick={() => markTabRead(8)}
                className="px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-bold rounded-xl hover:from-emerald-500 hover:to-teal-400 shadow-lg shadow-emerald-500/20 hover:scale-[1.02] transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>บันทึกการเรียนรู้จบหน่วยการเรียนที่ 1</span>
                <CheckCircle className="w-5 h-5 text-emerald-300" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Reusable sub-component function to render worksheet questions
  function renderWorksheet(tabId: number) {
    const questions = WORKSHEET_TABS[tabId];
    if (!questions) return null;

    const isTabCompleted = completedTabs.includes(tabId);

    return (
      <div className="mt-8 bg-slate-900/45 border border-slate-800/80 rounded-2xl p-5 sm:p-6 shadow-lg">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3.5 mb-5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm sm:text-base">📝 ใบงานย่อยเพื่อศึกษาความรู้ (Worksheet {tabId})</h4>
            <p className="text-[10px] text-gray-400">ตอบคำถามตัวเลือกให้ถูกต้องครบถ้วนเพื่อทำการบันทึกผ่านส่วนเนื้อหานี้</p>
          </div>
        </div>

        <div className="space-y-6">
          {questions.map((q, qIdx) => {
            const currentSelected = worksheetAnswers[q.id];
            const feedback = worksheetFeedback[q.id];

            return (
              <div key={q.id} className="space-y-2.5">
                <p className="text-xs sm:text-sm font-bold text-white">
                  คำถามที่ {qIdx + 1}: {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {q.options.map((option, optIdx) => {
                    const isSelected = currentSelected === option;
                    const isCorrect = option === q.correctAnswer;
                    
                    let btnStyle = 'bg-slate-950/30 border-slate-800 text-gray-400 hover:bg-slate-900/60 hover:text-white hover:border-slate-700';
                    
                    if (isTabCompleted) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-950/20 border-emerald-500 text-emerald-400';
                      } else {
                        btnStyle = 'opacity-50 bg-slate-950/10 border-slate-950 text-gray-600';
                      }
                    } else if (feedback?.show) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-950/20 border-emerald-500 text-emerald-400';
                      } else if (isSelected) {
                        btnStyle = 'bg-red-950/20 border-red-500 text-red-400';
                      } else {
                        btnStyle = 'opacity-50 bg-slate-950/10 border-slate-950 text-gray-600';
                      }
                    } else if (isSelected) {
                      btnStyle = 'bg-cyan-950/30 border-cyan-500 text-cyan-300';
                    }

                    return (
                      <button
                        key={optIdx}
                        disabled={isTabCompleted}
                        onClick={() => handleWorksheetOptionSelect(q.id, option)}
                        className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                      >
                        <span>{option}</span>
                        {isSelected && !feedback?.show && <div className="w-2 h-2 rounded-full bg-cyan-400"></div>}
                        {feedback?.show && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                        {feedback?.show && isSelected && !isCorrect && <div className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></div>}
                      </button>
                    );
                  })}
                </div>

                {feedback?.show && (
                  <div className={`text-[10px] leading-relaxed p-2.5 rounded-lg border ${
                    feedback.isCorrect 
                      ? 'bg-emerald-950/10 border-emerald-900/20 text-emerald-400' 
                      : 'bg-red-950/10 border-red-900/20 text-red-400'
                  }`}>
                    <p className="font-bold">{feedback.isCorrect ? '✓ ถูกต้อง!' : '✗ ยังไม่ถูก:'}</p>
                    <p className="text-gray-400 font-medium mt-0.5">{q.feedback}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Submit button */}
        {!isTabCompleted && (
          <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => submitWorksheet(tabId, questions)}
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-500 text-white font-bold rounded-xl text-xs sm:text-sm hover:from-cyan-500 hover:to-blue-400 shadow-md shadow-cyan-500/10 transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>ส่งคำตอบเพื่อปลดล็อกบทเรียน</span>
            </button>
          </div>
        )}
      </div>
    );
  }
}
