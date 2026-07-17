import React from 'react';
import { 
  Award, 
  TrendingUp, 
  CheckCircle, 
  BookOpen, 
  Sparkles, 
  ArrowUpRight,
  ShieldCheck,
  Activity
} from 'lucide-react';
import { LearningStatus } from '../types';

interface ScoreScreenProps {
  userName: string;
  preScore: number | null;
  postScore: number | null;
  learningStatus: LearningStatus;
  completedTabsCount: number;
}

export default function ScoreScreen({
  userName,
  preScore,
  postScore,
  learningStatus,
  completedTabsCount
}: ScoreScreenProps) {
  
  const pre = preScore !== null ? preScore : 0;
  const post = postScore !== null ? postScore : 0;
  const scoreDiff = post - pre;
  const improvementPercent = Math.round(((post - pre) / 5) * 100);

  // Determine quality level based on post-test
  let qualityGrade = 'D';
  let qualityLabel = 'ควรปรับปรุง (Needs Improvement)';
  let qualityColor = 'text-red-400 bg-red-500/10 border-red-500/20';

  if (post === 5) {
    qualityGrade = 'A';
    qualityLabel = 'ดีเยี่ยม (Excellent)';
    qualityColor = 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
  } else if (post === 4) {
    qualityGrade = 'B';
    qualityLabel = 'ดีมาก (Very Good)';
    qualityColor = 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
  } else if (post === 3) {
    qualityGrade = 'C';
    qualityLabel = 'ผ่านเกณฑ์ดี (Satisfactory)';
    qualityColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
  }

  // Determine systematic improvement feedback
  let improvementFeedback = 'แนะนำให้นักศึกษาลองย้อนกลับไปศึกษาเนื้อหาในจุดที่ยังผิดพลาดอีกครั้งเพื่อประเมินความเข้าใจใหม่';
  if (scoreDiff > 0) {
    improvementFeedback = `นักศึกษามีพัฒนาการเรียนรู้ที่เพิ่มขึ้นอย่างชัดเจนถึง +${scoreDiff} คะแนน (+${improvementPercent}%) สะท้อนความตั้งใจศึกษาบทเรียนเป็นอย่างดีเยี่ยม`;
  } else if (post === 5 && pre === 5) {
    improvementFeedback = 'นักศึกษามีความรู้พื้นฐานเรื่องการเขียนไพทอนที่สมบูรณ์แบบอยู่เดิม และรักษาระดับผลคะแนนไว้ได้อย่างยอดเยี่ยม!';
  } else if (scoreDiff === 0) {
    improvementFeedback = 'คะแนนสอบหลังเรียนของนักศึกษาอยู่ในระดับคงที่เมื่อเทียบกับก่อนเรียน แนะนำให้กดทำกิจกรรมเสริมและทำสอบอีกครั้งเพื่อปรับปรุงความรู้';
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-2 sm:p-4 md:p-6 font-sans text-white">
      <div className="flex items-center gap-3 mb-6">
        <span className="bg-cyan-500/15 p-2 rounded-xl text-cyan-400">
          <Activity className="w-5 h-5" />
        </span>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            📊 ระบบตรวจคะแนนและการพัฒนาความก้าวหน้า
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">รายงานผลการเรียนแบบ Real-time วิเคราะห์ระดับคุณภาพและสถิติพัฒนาการ</p>
        </div>
      </div>

      {/* Main Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {/* Status Card */}
        <div className="glass-panel rounded-2xl p-4.5 border border-slate-800">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">สถานะความสำเร็จ</p>
          <div className="flex items-center justify-between mt-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
              learningStatus === 'เรียนจบ'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
            }`}>
              [ {learningStatus} ]
            </span>
            <span className="text-xs text-gray-400 font-semibold">{completedTabsCount} / 8 บทเรียนย่อย</span>
          </div>
          <div className="w-full bg-slate-900 h-2 rounded-full mt-4 overflow-hidden">
            <div 
              className="bg-cyan-500 h-full rounded-full transition-all"
              style={{ width: `${(completedTabsCount / 8) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Quality Assessment Card */}
        <div className="glass-panel rounded-2xl p-4.5 border border-slate-800">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">ระดับผลการศึกษา (Grade)</p>
          <div className="flex items-center gap-3.5 mt-2">
            <span className={`text-4xl font-black px-4 py-1.5 rounded-2xl border ${qualityColor}`}>
              {qualityGrade}
            </span>
            <div>
              <p className="text-xs font-bold text-gray-300">{qualityLabel}</p>
              <p className="text-[10px] text-gray-400 mt-0.5">คำนวณตามคะแนนสอบหลังเรียนสูงสุด</p>
            </div>
          </div>
        </div>

        {/* Improvement Indicator Card */}
        <div className="glass-panel rounded-2xl p-4.5 border border-slate-800">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">พัฒนาการการเรียนรู้</p>
          <div className="flex items-center justify-between mt-2.5">
            <div>
              <span className={`text-2xl font-black flex items-center ${
                scoreDiff > 0 ? 'text-emerald-400' : scoreDiff === 0 ? 'text-gray-400' : 'text-red-400'
              }`}>
                {scoreDiff > 0 ? `+${scoreDiff}` : scoreDiff} คะแนน
              </span>
              <p className="text-[10px] text-gray-400 mt-0.5">เทียบกับคะแนนทดสอบก่อนเรียน</p>
            </div>
            {scoreDiff > 0 && (
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <TrendingUp className="w-5 h-5" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Visual Charts Comparison Panel */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm sm:text-base mb-1.5 text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>เปรียบเทียบผลคะแนนสอบ (Pre vs Post-Test)</span>
            </h3>
            <p className="text-xs text-gray-400">วิเคราะห์ความคืบหน้าของคะแนนเก็บก่อนเรียนและหลังเรียน</p>
          </div>

          {/* Graphical Representation */}
          <div className="my-8 space-y-6">
            {/* Pre test bar */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5 font-bold text-gray-300">
                <span>คะแนนสอบก่อนเรียน (Pre-test)</span>
                <span>{pre} / 5 คะแนน</span>
              </div>
              <div className="w-full bg-slate-900/60 border border-slate-800 h-6 rounded-lg overflow-hidden flex">
                <div 
                  className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-lg transition-all duration-500 flex items-center justify-end pr-3"
                  style={{ width: `${(pre / 5) * 100}%` }}
                >
                  {pre > 0 && <span className="text-[10px] font-bold text-white">{Math.round((pre / 5) * 100)}%</span>}
                </div>
              </div>
            </div>

            {/* Post test bar */}
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5 font-bold text-gray-300">
                <span>คะแนนสอบหลังเรียน (Post-test)</span>
                <span className="text-emerald-400">{post} / 5 คะแนน</span>
              </div>
              <div className="w-full bg-slate-900/60 border border-slate-800 h-6 rounded-lg overflow-hidden flex">
                <div 
                  className="bg-gradient-to-r from-emerald-600 to-teal-500 h-full rounded-lg transition-all duration-500 flex items-center justify-end pr-3"
                  style={{ width: `${(post / 5) * 100}%` }}
                >
                  {post > 0 && <span className="text-[10px] font-bold text-white">{Math.round((post / 5) * 100)}%</span>}
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-[11px] text-gray-500 bg-slate-900/30 p-2 rounded-lg border border-slate-800/40 font-medium">
            * ระบบอนุญาตให้ทำคะแนนหลังเรียนซ้ำได้ เพื่อส่งเสริมการเรียนรู้ด้วยตนเองอย่างสูงสุด
          </div>
        </div>

        {/* Evaluation Summary Feedback Card */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm sm:text-base mb-1.5 text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ผลการประเมินและการวิเคราะห์ของระบบ</span>
            </h3>
            <p className="text-xs text-gray-400">บทสรุปทางวิชาการและแนวคิดพัฒนาระบบความจำรายวิชาไพทอน</p>
          </div>

          <div className="my-6 bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-xl shrink-0">📊</span>
              <div>
                <p className="text-xs font-bold text-white">บทวิเคราะห์ระดับทักษะ:</p>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                  {improvementFeedback}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-slate-800/60 pt-3">
              <span className="text-xl shrink-0">🎯</span>
              <div>
                <p className="text-xs font-bold text-white">คำแนะนำเพื่อประกอบการอาชีพ:</p>
                <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                  เมื่อเข้าใจโครงสร้าง Syntax และการแสดงผล print() แล้ว นักศึกษาสามารถศึกษาในหน่วยถัดไปเพื่อนำเอาคำสั่งไพทอนไปใช้คำนวณและประมวลผลระบบฐานข้อมูลจริงในอุตสาหกรรมคอมพิวเตอร์
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-cyan-400 font-semibold justify-center">
            <CheckCircle className="w-4 h-4 text-emerald-400 fill-emerald-500/10" />
            <span>เชื่อมต่อกับฐานข้อมูล Google Sheet เรียบร้อยแล้ว</span>
          </div>
        </div>
      </div>
    </div>
  );
}
