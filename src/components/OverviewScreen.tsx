import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle, 
  Terminal, 
  HelpCircle, 
  Users, 
  Cpu, 
  Award,
  ArrowRight,
  Sparkles,
  Trophy,
  Search
} from 'lucide-react';

interface LeaderboardEntry {
  name: string;
  role: string;
  score: number;
  date: string;
}

interface OverviewScreenProps {
  userName: string;
  onStartStudy: () => void;
  isPretestCompleted: boolean;
  leaderboard: LeaderboardEntry[];
}

export default function OverviewScreen({ userName, onStartStudy, isPretestCompleted, leaderboard }: OverviewScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter leaderboard dynamically in real-time
  const filteredLeaderboard = leaderboard
    .filter(entry => 
      entry.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => b.score - a.score)
    .map((entry, index) => ({
      ...entry,
      rank: index + 1
    }));
  return (
    <div className="w-full max-w-4xl mx-auto p-2 sm:p-4 md:p-6 font-sans text-white">
      {/* Welcome Hero Card */}
      <div className="glass-panel rounded-[32px] p-6 sm:p-8 shadow-2xl relative overflow-hidden mb-6 shine-effect border border-white/10">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/5 text-blue-300 text-xs font-semibold border border-white/10 mb-5 float-effect tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>บทเรียนออนไลน์ระบบไฮบริด (Interactive SPA)</span>
        </span>

        <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
          สวัสดีครับนักศึกษา, <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">{userName}</span> 🎓
        </h2>
        <p className="text-sm sm:text-base text-gray-300 mt-3 max-w-2xl leading-relaxed">
          ยินดีต้อนรับเข้าสู่วิชา <strong>การเขียนโปรแกรมไพทอน (รหัสวิชา 21903-2011)</strong> สำหรับกลุ่มระดับประกาศนียบัตรวิชาชีพ (ปวช.) 
          บทเรียนออนไลน์นี้จะพาไปศึกษาความรู้หน่วยที่ 1: แนะนำภาษาไพทอน การติดตั้งเครื่องมือ และไวยากรณ์เบื้องต้น แบบครบวงจรและสนุกสนาน
        </p>

        {/* Start CTA Button */}
        <div className="mt-7">
          <button
            onClick={onStartStudy}
            className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm rounded-2xl hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-cyan-500/20 hover:scale-[1.01] hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2.5 group"
          >
            <span>{isPretestCompleted ? 'เรียนรู้เนื้อหาบทเรียนต่อ' : 'ทำแบบทดสอบก่อนเรียนเพื่อเริ่มการเรียนรู้'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Target & Prerequisite Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Core Objectives */}
        <div className="glass-panel rounded-[32px] p-6 sm:p-8 border border-white/10 relative overflow-hidden">
          <h3 className="font-bold text-sm sm:text-base mb-5 text-white flex items-center gap-2.5 border-b border-white/10 pb-3">
            <CheckCircle className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
            <span>วัตถุประสงค์เชิงพฤติกรรม (Learning Objectives)</span>
          </h3>
          
          <ul className="space-y-4 text-xs sm:text-sm text-gray-300 font-medium pl-1">
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 font-mono font-bold shrink-0">1.</span>
              <p>สามารถบอกคุณลักษณะเด่นและประโยชน์ประยุกต์ใช้งานของภาษาไพทอนได้ถูกต้อง</p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 font-mono font-bold shrink-0">2.</span>
              <p>เข้าใจส่วนประกอบของ IDE และเลือกเครื่องมือติดตั้งได้เหมาะสมแก่คอมพิวเตอร์</p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 font-mono font-bold shrink-0">3.</span>
              <p>สามารถดาวน์โหลด ติดตั้ง และกำหนดค่าสภาพแวดล้อม (Add Python to PATH) ได้สำเร็จ</p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 font-mono font-bold shrink-0">4.</span>
              <p>เข้าใจไวยากรณ์ ข้อกำหนดการเยื้องวรรค และคอมเมนต์รหัสได้ถูกต้องตามระเบียบ</p>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-cyan-400 font-mono font-bold shrink-0">5.</span>
              <p>ใช้งานคำสั่ง print() ร่วมกับตัวคั่น sep และการปิดท้าย end เพื่อจัดแสดงผลได้เหมาะสม</p>
            </li>
          </ul>
        </div>

        {/* Prerequisites and basic tools */}
        <div className="glass-panel rounded-[32px] p-6 sm:p-8 border border-white/10 relative overflow-hidden flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm sm:text-base mb-5 text-white flex items-center gap-2.5 border-b border-white/10 pb-3">
              <Users className="w-4.5 h-4.5 text-blue-400 shrink-0" />
              <span>ความรู้พื้นฐานของนักศึกษา (Prerequisites)</span>
            </h3>
            
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-5">
              เพื่อประโยชน์และความเข้าใจระดับสูงสุดในการเรียนวิชานี้ นักศึกษาควรมีความรู้พื้นฐานและมีเงื่อนไขสิ่งเหล่านี้มาบ้าง:
            </p>

            <ul className="space-y-3.5 text-xs sm:text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-blue-500/80 border border-blue-400/30"></span>
                <span>มีทักษะการเปิดคอมพิวเตอร์และดาวน์โหลดข้อมูลเบื้องต้น</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-blue-500/80 border border-blue-400/30"></span>
                <span>เข้าใจขั้นตอนวิธีคิดอย่างมีโครงสร้างและตรรกศาสตร์เบื้องต้น</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-blue-500/80 border border-blue-400/30"></span>
                <span>มีเครื่องมือพร้อมเรียนรู้อย่างสม่ำเสมอในห้องวิจัยคอมพิวเตอร์</span>
              </li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl mt-5">
            <p className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
              <span>💡 ข้อมูลแนะแนวด่วน:</span>
            </p>
            <p className="text-[11px] sm:text-xs text-gray-400 mt-1.5 leading-relaxed">
              บทเรียนออนไลน์นี้จัดเก็บประวัติสถิติและคะแนนสอบลงสู่ Google Sheets แท็บอัตโนมัติ กรุณาศึกษาตามลำดับขั้นตอนเพื่อผลสำเร็จทางสถิติของวิชา!
            </p>
          </div>
        </div>
      </div>

      {/* Leaderboard Section (Visible only after logging in, placed on the Home page) */}
      <div className="w-full mt-6">
        <div className="glass-panel rounded-[32px] p-6 shadow-2xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-3xl -z-10"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm sm:text-base text-white">🏆 ตารางผู้นำคะแนนสูงสุด (Leaderboard)</h3>
                <p className="text-[11px] text-gray-400">เรียงตามคะแนนแบบทดสอบหลังเรียนสูงสุด (Post-test) ของเพื่อนร่วมห้องเรียน</p>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="พิมพ์เพื่อค้นหารายชื่อเพื่อนร่วมชั้น..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 bg-slate-950/60 border border-white/10 rounded-2xl text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-yellow-500/50 transition-all"
              />
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto rounded-2xl border border-white/5 bg-slate-950/40">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-gray-400 uppercase tracking-widest text-[9px] sm:text-[10px]">
                  <th className="py-4 px-4 font-bold text-center w-16 sm:w-20">อันดับ</th>
                  <th className="py-4 px-4 font-bold">ชื่อ-นามสกุล</th>
                  <th className="py-4 px-4 font-bold">กลุ่มเรียน / บทบาท</th>
                  <th className="py-4 px-4 font-bold text-center">คะแนนหลังเรียน</th>
                  <th className="py-4 px-4 font-bold text-right">วันที่ศึกษา</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredLeaderboard.length > 0 ? (
                  filteredLeaderboard.map((entry, idx) => {
                    const rankColor = entry.rank === 1 
                      ? 'text-yellow-400 bg-yellow-500/10 border border-yellow-500/20' 
                      : entry.rank === 2 
                      ? 'text-slate-300 bg-slate-400/10 border border-slate-400/20' 
                      : entry.rank === 3 
                      ? 'text-amber-500 bg-amber-600/10 border border-amber-500/20' 
                      : 'text-gray-400 bg-white/5 border border-white/5';

                    return (
                      <tr 
                        key={idx} 
                        className="hover:bg-white/5 transition-colors group"
                      >
                        <td className="py-4 px-4 text-center">
                          <span className={`inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-xs font-extrabold border ${rankColor}`}>
                            {entry.rank}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-semibold text-white group-hover:text-cyan-300 transition-colors">
                          {entry.name}
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-300 text-[10px] uppercase font-bold tracking-wider bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                            {entry.role === 'admin' ? 'ผู้ดูแลระบบ' : 'นักศึกษา ปวช.'}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full whitespace-nowrap">
                            {entry.score} / 5
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right text-[10px] sm:text-[11px] text-gray-500 font-mono">
                          {entry.date}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500 font-medium">
                      ไม่พบข้อมูลรายชื่อนักศึกษาที่ค้นหาในตาราง
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
