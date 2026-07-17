import React, { useState } from 'react';
import { LogIn, BookOpen, GraduationCap, Users } from 'lucide-react';
import { Role } from '../types';

interface LoginScreenProps {
  onLogin: (name: string, role: Role) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<Role>('student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      return;
    }
    onLogin(username.trim(), role);
  };

  return (
    <div className="min-h-screen text-white flex flex-col justify-between p-4 sm:p-6 md:p-8 font-sans w-full max-w-5xl mx-auto z-10">
      {/* Upper Brand / Topic Banner */}
      <div className="text-center mt-6 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-light text-cyan-300 text-xs font-semibold mb-4 float-effect tracking-wide">
          <span className="text-sm">🎓</span>
          <span>ระดับชั้น: ประกาศนียบัตรวิชาชีพ (ปวช.)</span>
        </div>
        <h2 className="text-xs uppercase tracking-widest text-[#94A3B8] font-bold">
          วิชา: การเขียนโปรแกรมไพทอน
        </h2>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mt-3 bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent drop-shadow">
          บทเรียนออนไลน์แบบสื่อมีปฏิสัมพันธ์
        </h1>
        <p className="text-base sm:text-lg text-gray-300 mt-3 font-normal max-w-2xl mx-auto">
          หัวข้อ: แนะนำภาษาไพทอน การติดตั้งเครื่องมือ และไวยากรณ์ (Syntax) เบื้องต้น
        </p>
      </div>

      {/* Main Login Box */}
      <div className="w-full max-w-md mx-auto my-4">
        <div className="glass-panel rounded-[32px] p-6 sm:p-8 shadow-2xl relative overflow-hidden shine-effect border border-white/10">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>

          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20 mb-4 transform hover:scale-105 transition-transform">
              <span className="text-3xl">🐍</span>
            </div>
            <h3 className="text-xl font-bold text-center text-white">เข้าสู่ระบบการศึกษา</h3>
            <p className="text-gray-400 text-xs text-center mt-1">กรอกชื่อของคุณและเลือกบทบาทเพื่อเริ่มเข้าศึกษาบทเรียน</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">ชื่อ-นามสกุล ผู้เรียน</label>
              <input
                type="text"
                required
                placeholder="ตัวอย่าง: ณัฐดนัย โพธิ์ทอง"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">บทบาทผู้ใช้งาน</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border text-xs font-bold transition-all cursor-pointer hover:scale-[1.01] ${
                    role === 'student'
                      ? 'bg-white/10 border-white/20 text-white shadow-xl'
                      : 'bg-white/1 border-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>นักศึกษา ปวช.</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border text-xs font-bold transition-all cursor-pointer hover:scale-[1.01] ${
                    role === 'admin'
                      ? 'bg-white/10 border-white/20 text-white shadow-xl'
                      : 'bg-white/1 border-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>ผู้ดูแลระบบ</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm rounded-2xl shadow-lg shadow-blue-500/20 hover:from-blue-500 hover:to-cyan-400 hover:scale-[1.01] hover:-translate-y-0.5 transition-all cursor-pointer focus:outline-none flex items-center justify-center gap-2 group"
            >
              <span>เข้าห้องเรียนไพทอน</span>
              <LogIn className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
