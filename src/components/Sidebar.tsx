import { 
  BookOpen, 
  HelpCircle, 
  LogOut, 
  PenTool, 
  PlayCircle, 
  Award, 
  ShieldCheck, 
  Lock, 
  Menu, 
  X,
  GraduationCap
} from 'lucide-react';
import Swal from 'sweetalert2';
import { Role } from '../types';

interface SidebarProps {
  currentScreen: string;
  onScreenChange: (screen: string) => void;
  userRole: Role;
  progressLocked: {
    content: boolean;
    practice: boolean;
    postTest: boolean;
    score: boolean;
  };
  userName: string;
  onLogout: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({
  currentScreen,
  onScreenChange,
  userRole,
  progressLocked,
  userName,
  onLogout,
  isOpen,
  setIsOpen
}: SidebarProps) {

  const menuItems = [
    {
      id: 'overview',
      label: 'แนะนำบทเรียน (Overview)',
      icon: BookOpen,
      locked: false,
    },
    {
      id: 'pretest',
      label: 'แบบทดสอบก่อนเรียน (Pre-test)',
      icon: PenTool,
      locked: false, // Always unlocked so they can do it
    },
    {
      id: 'content',
      label: 'เนื้อหาการเรียนรู้ (Content Tabs)',
      icon: PlayCircle,
      locked: progressLocked.content,
    },
    {
      id: 'practice',
      label: 'กิจกรรมฝึกปฏิบัติ (Practice Games)',
      icon: Award,
      locked: progressLocked.practice,
    },
    {
      id: 'posttest',
      label: 'แบบทดสอบหลังเรียน (Post-test)',
      icon: PenTool,
      locked: progressLocked.postTest,
    },
    {
      id: 'score',
      label: 'ตรวจสอบคะแนน (Evaluation)',
      icon: Award,
      locked: progressLocked.score,
    },
  ];

  // Help dialog popup
  const showHelpGuide = () => {
    Swal.fire({
      title: '📖 คู่มือแนะแนวการใช้งานระบบ',
      html: `
        <div class="text-left text-slate-700 font-sans space-y-3 max-h-96 overflow-y-auto pr-2 text-sm leading-relaxed">
          <p class="font-bold text-blue-600 border-b pb-1">ยินดีต้อนรับนักศึกษา ปวช. ทุกท่านเข้าสู่ระบบบทเรียนออนไลน์!</p>
          <p>เพื่อผ่านเกณฑ์การประเมินวิชา <span class="font-bold">การเขียนโปรแกรมไพทอน</span> โปรดปฏิบัติตามลำดับขั้นตอนดังนี้:</p>
          <ol class="list-decimal pl-5 space-y-2">
            <li><span class="font-bold text-slate-900">ทำแบบทดสอบก่อนเรียน (Pre-test)</span> จำนวน 5 ข้อเพื่อวัดพื้นฐานความรู้เดิม (ระบบจับเวลาข้อละ 20 วินาที)</li>
            <li><span class="font-bold text-slate-900">ศึกษาใบความรู้และสื่อวิดีโอ (Content Tabs)</span> ทั้งหมด 8 แท็บ และ <span class="font-bold text-emerald-600">ตอบคำถามใบงานย่อย</span> ในแต่ละแท็บ เพื่อปลดล็อกส่วนกิจกรรม</li>
            <li><span class="font-bold text-slate-900">เล่นกิจกรรมทบทวนความรู้ (Practice Games)</span> เพื่อฝึกทักษะและเสริมทักษะความเข้าใจ</li>
            <li><span class="font-bold text-slate-900">ทำแบบทดสอบหลังเรียน (Post-test)</span> เพื่อเก็บคะแนนจริงและวัดผลการพัฒนา</li>
            <li><span class="font-bold text-slate-900">ตรวจสอบสถิติ (Evaluation)</span> วิเคราะห์ผลการเรียน ระดับคุณภาพเกรด และอัตราการพัฒนาการเรียนรู้</li>
          </ol>
          <p class="text-xs text-slate-400 pt-2 border-t">หากเข้าเรียนด้วยสิทธิ์ 'ผู้ดูแลระบบ (Admin)' คุณจะมองเห็นระบบรายงานแบบเรียลไทม์เพื่อสอดส่องความก้าวหน้าของทุกคน</p>
        </div>
      `,
      confirmButtonText: 'รับทราบ คู่มือการใช้งาน',
      confirmButtonColor: '#3b82f6',
      customClass: {
        popup: 'rounded-2xl border border-slate-200'
      }
    });
  };

  return (
    <>
      {/* Mobile Toggle Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#0A0C10]/80 backdrop-blur-md border-b border-white/10 text-white z-40 relative">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/10 shrink-0">
            <span className="text-sm">🐍</span>
          </div>
          <span className="font-bold text-sm tracking-tight truncate max-w-[200px]">
            Python Pro (ปวช.)
          </span>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 w-80 bg-black/40 backdrop-blur-xl border-r border-white/10 flex flex-col justify-between p-6 text-[#E2E8F0] z-50 transition-transform duration-300 transform md:translate-x-0 md:static md:h-screen
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header Info */}
        <div className="space-y-6">
          <div className="flex items-center justify-between md:justify-start gap-3 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <span className="text-2xl">🐍</span>
              </div>
              <div>
                <h1 className="font-bold text-lg leading-tight text-white">Python Pro</h1>
                <p className="text-xs text-blue-400 font-medium tracking-wide uppercase">ระดับชั้น ปวช. (หน่วยที่ 1)</p>
              </div>
            </div>
            {/* Close button inside sidebar on mobile */}
            <button 
              onClick={() => setIsOpen(false)}
              className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Lesson Topic Title */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">หัวข้อบทเรียนปัจจุบัน</p>
            <p className="text-sm font-medium text-blue-100">
              แนะนำภาษาไพทอน การติดตั้งเครื่องมือ และไวยากรณ์ (Syntax) เบื้องต้น
            </p>
          </div>

          {/* Profile Card */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 border-2 border-white/20 flex items-center justify-center overflow-hidden shrink-0">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=0D8ABC&color=fff`} alt="avatar" />
            </div>
            <div className="truncate flex-1">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">ยินดีต้อนรับ</p>
              <p className="text-sm font-bold text-white truncate">{userName}</p>
              <span className="inline-flex items-center text-[10px] bg-blue-500/10 text-blue-300 border border-blue-500/20 px-2 py-0.5 mt-1 rounded-full">
                {userRole === 'admin' ? '👮 ผู้ดูแลระบบ' : '🎓 นักศึกษา ปวช.'}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            <div className="px-3 py-1 text-[11px] font-bold text-gray-500 uppercase tracking-widest">Learning Path</div>
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              const isActive = currentScreen === item.id;

              return (
                <button
                  key={item.id}
                  disabled={item.locked && userRole !== 'admin'}
                  onClick={() => {
                    onScreenChange(item.id);
                    setIsOpen(false); // Auto close mobile sidebar
                  }}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-left text-sm font-medium transition-all cursor-pointer hover:scale-[1.01]
                    ${isActive 
                      ? 'bg-white/5 border-white/10 text-white shadow-xl' 
                      : item.locked && userRole !== 'admin'
                      ? 'opacity-40 bg-white/1 border-white/5 text-gray-500 cursor-not-allowed italic'
                      : 'bg-transparent border-transparent text-gray-400 hover:bg-white/5 hover:border-white/10'
                    }
                  `}
                >
                  <div className="flex items-center gap-3 truncate">
                    <span className={`text-[11px] font-mono opacity-50 shrink-0 ${isActive ? 'text-blue-400 font-bold' : ''}`}>
                      {item.locked && userRole !== 'admin' ? '🔒' : `0${idx + 1}`}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </div>
                </button>
              );
            })}

            {/* Admin Extra Screen Link */}
            {userRole === 'admin' && (
              <button
                onClick={() => {
                  onScreenChange('admin');
                  setIsOpen(false);
                }}
                className={`
                  w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-left text-sm font-medium transition-all cursor-pointer hover:scale-[1.01]
                  ${currentScreen === 'admin' 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                    : 'bg-transparent border-transparent text-gray-400 hover:bg-white/5 hover:border-white/10'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>👮 แผงควบคุมแอดมิน (Admin)</span>
                </div>
              </button>
            )}
          </nav>
        </div>

        {/* Footer Actions / Attribution */}
        <div className="space-y-4 pt-4 border-t border-white/10 bg-black/20 mt-6 rounded-2xl p-4">
          <div className="flex flex-col gap-2">
            <button
              onClick={showHelpGuide}
              className="w-full py-2.5 rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-gray-300 hover:bg-white/10 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
              <span>คู่มือการใช้งานระบบ</span>
            </button>
            <button
              onClick={onLogout}
              className="w-full py-2.5 rounded-xl border border-red-500/20 bg-red-500/5 text-xs font-bold text-red-400 hover:bg-red-500/10 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>ออกจากระบบ</span>
            </button>
          </div>

          <div className="text-center text-[10px] text-gray-600 font-medium">
            <p>© 2026 | Natdanai Phothong</p>
          </div>
        </div>
      </aside>

      {/* Overlay behind mobile sidebar */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/60 z-30 transition-opacity"
        ></div>
      )}
    </>
  );
}
