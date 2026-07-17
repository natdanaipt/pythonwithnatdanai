import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  BarChart3, 
  Award, 
  FileSpreadsheet, 
  ArrowUpRight, 
  GraduationCap,
  Calendar
} from 'lucide-react';
import { StudentLog } from '../types';

interface AdminScreenProps {
  logs: StudentLog[];
}

export default function AdminScreen({ logs }: AdminScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sheetUrl, setSheetUrl] = useState(() => {
    return localStorage.getItem('admin_sheet_url') || '';
  });
  const [appsScriptUrl, setAppsScriptUrl] = useState(() => {
    return localStorage.getItem('admin_apps_script_url') || '';
  });

  const handleSaveSheetUrl = (url: string) => {
    setSheetUrl(url);
    localStorage.setItem('admin_sheet_url', url);
  };

  const handleSaveAppsScriptUrl = (url: string) => {
    setAppsScriptUrl(url);
    localStorage.setItem('admin_apps_script_url', url);
  };

  // Filter logs dynamically
  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || log.learningStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate aggregated stats
  const totalStudents = logs.filter(l => l.role === 'student').length;
  const totalAdmins = logs.filter(l => l.role === 'admin').length;
  
  const studentLogs = logs.filter(l => l.role === 'student');
  const finishedCount = studentLogs.filter(l => l.learningStatus === 'เรียนจบ').length;
  const completionRate = totalStudents > 0 ? Math.round((finishedCount / totalStudents) * 100) : 0;

  // Average Pre and Post scores
  const studentsWithPre = studentLogs.filter(l => typeof l.preTestScore === 'number' || !isNaN(Number(l.preTestScore)));
  const avgPre = studentsWithPre.length > 0 
    ? (studentsWithPre.reduce((sum, current) => sum + Number(current.preTestScore), 0) / studentsWithPre.length).toFixed(1)
    : '0.0';

  const studentsWithPost = studentLogs.filter(l => typeof l.postTestScore === 'number' || !isNaN(Number(l.postTestScore)));
  const avgPost = studentsWithPost.length > 0 
    ? (studentsWithPost.reduce((sum, current) => sum + Number(current.postTestScore), 0) / studentsWithPost.length).toFixed(1)
    : '0.0';

  return (
    <div className="w-full max-w-6xl mx-auto p-2 sm:p-4 md:p-6 font-sans text-white">
      {/* Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-300 bg-clip-text text-transparent flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-400" />
            <span>👮 ระบบตรวจสอบสถิติสำหรับผู้ดูแลระบบ (Admin Dashboard)</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">ควบคุม ตรวจสอบ และติดตามสถานะความก้าวหน้าและการทำคะแนนของทุกคน</p>
        </div>

        {/* Google Sheet ID indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-gray-400">
          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
          <span>Sheet ID: 1Gxs89...U8zs</span>
        </div>
      </div>

      {/* Aggregate Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div className="glass-panel rounded-2xl p-4.5 border border-slate-800">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">จำนวนนักศึกษาระบบ</p>
          <div className="flex justify-between items-end mt-2">
            <span className="text-3xl font-black text-cyan-400">{totalStudents}</span>
            <span className="text-xs text-gray-500 font-semibold">คนลงทะเบียน</span>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4.5 border border-slate-800">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider font-sans">อัตราการเรียนจบ</p>
          <div className="flex justify-between items-end mt-2">
            <span className="text-3xl font-black text-emerald-400">{completionRate}%</span>
            <span className="text-xs text-gray-500 font-semibold">{finishedCount} จาก {totalStudents} คน</span>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4.5 border border-slate-800">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">คะแนนสอบก่อนเรียนเฉลี่ย</p>
          <div className="flex justify-between items-end mt-2">
            <span className="text-3xl font-black text-blue-400">{avgPre} <span className="text-xs text-gray-500">/ 5</span></span>
            <span className="text-xs text-gray-500 font-semibold">Pre-Test Average</span>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4.5 border border-slate-800">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">คะแนนสอบหลังเรียนเฉลี่ย</p>
          <div className="flex justify-between items-end mt-2">
            <span className="text-3xl font-black text-yellow-400">{avgPost} <span className="text-xs text-gray-500">/ 5</span></span>
            <span className="text-xs text-gray-500 font-semibold text-yellow-500">Post-Test Average</span>
          </div>
        </div>
      </div>

      {/* Real-time search & filters container */}
      <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-xl mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-sm text-white">กรองข้อมูลและค้นหาเรียลไทม์</h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Real-time Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="พิมพ์เพื่อค้นหาชื่อนักเรียน..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs sm:text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-cyan-500 cursor-pointer"
            >
              <option value="all">แสดงสถานะทั้งหมด</option>
              <option value="เรียนจบ">เฉพาะผู้ที่: เรียนจบ</option>
              <option value="กำลังเรียน">เฉพาะผู้ที่: กำลังเรียน</option>
              <option value="ยังไม่เรียน">เฉพาะผู้ที่: ยังไม่เรียน</option>
            </select>
          </div>
        </div>

        {/* Interactive Students Log Table */}
        <div className="overflow-x-auto rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/60 border-b border-slate-800 text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4 font-semibold text-center w-20">ID</th>
                <th className="py-3 px-4 font-semibold">ชื่อ-นามสกุล</th>
                <th className="py-3 px-4 font-semibold">สิทธิ์ผู้ใช้</th>
                <th className="py-3 px-4 font-semibold text-center">สถานะการเรียน</th>
                <th className="py-3 px-4 font-semibold text-center">คะแนนก่อนเรียน</th>
                <th className="py-3 px-4 font-semibold text-center">คะแนนหลังเรียน</th>
                <th className="py-3 px-4 font-semibold">ประเมินพัฒนาการ</th>
                <th className="py-3 px-4 font-semibold">เวลาเข้าเรียน</th>
                <th className="py-3 px-4 font-semibold">เวลาล็อกเอาต์</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900/40">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log, index) => {
                  return (
                    <tr 
                      key={log.id} 
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3 px-4 text-center font-mono text-[10px] text-gray-500">
                        {log.id.slice(0, 10)}
                      </td>
                      <td className="py-3 px-4 font-semibold text-white">
                        {log.name}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold border ${
                          log.role === 'admin'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        }`}>
                          {log.role === 'admin' ? 'ผู้ดูแลระบบ' : 'นักศึกษา'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-semibold ${
                          log.learningStatus === 'เรียนจบ'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : log.learningStatus === 'กำลังเรียน'
                            ? 'bg-yellow-500/10 text-yellow-400'
                            : 'bg-red-500/10 text-red-400'
                        }`}>
                          {log.learningStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-blue-400">
                        {log.preTestScore !== null && log.preTestScore !== '-' ? `${log.preTestScore} / 5` : '-'}
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-emerald-400">
                        {log.postTestScore !== null && log.postTestScore !== '-' ? `${log.postTestScore} / 5` : '-'}
                      </td>
                      <td className="py-3 px-4 text-gray-300 font-medium max-w-xs truncate">
                        {log.evaluation}
                      </td>
                      <td className="py-3 px-4 text-gray-500 font-mono text-[10px]">
                        {log.loginTime}
                      </td>
                      <td className="py-3 px-4 text-gray-500 font-mono text-[10px]">
                        {log.logoutTime}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-gray-500 font-medium">
                    ไม่พบข้อมูลประวัติและคะแนนสอบที่ระบุ
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Google Sheets & Apps Script Integration Control */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/10 shadow-xl mt-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
        
        <div className="flex flex-col gap-4 border-b border-white/5 pb-5 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white">📊 ตั้งค่าการเชื่อมต่อฐานข้อมูล Google Sheets & API Logger</h3>
              <p className="text-[11px] text-gray-400">กำหนดแหล่งสถิติ และ Web App URL สำหรับรับส่งข้อมูลผู้เรียนแบบเรียลไทม์</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            {/* Input 1: Google Sheet URL */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-emerald-300 uppercase tracking-wider">
                1. ลิงก์มุมมอง Google Sheet (สำหรับแสดงผลแดชบอร์ดด้านล่าง)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="เช่น https://docs.google.com/spreadsheets/d/..."
                  value={sheetUrl}
                  onChange={(e) => handleSaveSheetUrl(e.target.value)}
                  className="px-3 py-2 bg-slate-950/60 border border-white/10 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500 w-full"
                />
                {sheetUrl && (
                  <a
                    href={sheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 font-bold rounded-xl text-xs hover:bg-emerald-600/30 transition-all cursor-pointer inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>เปิดชีต</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <span className="block text-[10px] text-slate-400 leading-relaxed">
                * ต้องตั้งค่าสิทธิ์การแชร์ใน Google Sheet ให้เป็น <strong>"ทุกคนที่มีลิงก์ (Anyone with the link)"</strong> และเลือกสิทธิ์ <strong>"มีสิทธิ์อ่าน (Viewer)"</strong> หรือสูงกว่า
              </span>
            </div>

            {/* Input 2: Google Apps Script Web App URL */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider">
                2. ลิงก์เว็บแอป Google Apps Script (สำหรับส่งคะแนนและสถิติเข้าชีต)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="เช่น https://script.google.com/macros/s/.../exec"
                  value={appsScriptUrl}
                  onChange={(e) => handleSaveAppsScriptUrl(e.target.value)}
                  className="px-3 py-2 bg-slate-950/60 border border-white/10 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500 w-full"
                />
                {appsScriptUrl && (
                  <button
                    onClick={() => handleSaveAppsScriptUrl('')}
                    className="px-3 py-2 bg-red-500/10 border border-red-500/20 text-red-400 font-bold rounded-xl text-xs hover:bg-red-500/20 transition-all cursor-pointer whitespace-nowrap"
                  >
                    รีเซ็ต
                  </button>
                )}
              </div>
              <span className="block text-[10px] text-slate-400 leading-relaxed">
                * ใส่ URL ที่ได้จากการกด <strong>"Deploy (ทำให้ใช้งานได้ในรูปแบบเว็บแอป)"</strong> จากระบบ Apps Script ในชีตของท่าน (กำหนดสิทธิ์เป็น <strong>"Anyone (ทุกคน)"</strong>)
              </span>
            </div>
          </div>
        </div>

        {/* Informative Instructions / Guide on how to write Apps Script */}
        <div className="bg-slate-950/60 rounded-2xl p-4 sm:p-5 border border-white/5 mb-6 text-xs text-gray-300 space-y-4">
          <h4 className="font-bold text-white text-sm flex items-center gap-1.5 text-emerald-400">
            <span>💡 วิธีทำให้นักเรียนเข้าเรียนและคะแนนส่งเข้า Google Sheets ของท่านทันที:</span>
          </h4>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 leading-relaxed">
            <div className="space-y-2 text-gray-400">
              <p className="font-semibold text-white">🛠️ ขั้นตอนบน Google Sheet:</p>
              <ol className="list-decimal pl-4 space-y-1.5">
                <li>เปิดไฟล์ Google Sheet ของท่าน (ชื่อแถวคอลัมน์แรก Row 1 ต้องเรียงตามรูป: <code className="text-emerald-400">ID</code>, <code className="text-emerald-400">ชื่อ-นามสกุล</code>, <code className="text-emerald-400">บทบาทผู้ใช้</code>, <code className="text-emerald-400">สถานะการเรียน</code>, <code className="text-emerald-400">สอบก่อนเรียน (Pre-test)</code>, <code className="text-emerald-400">สอบหลังเรียน (Post-test)</code>, <code className="text-emerald-400">ระดับการประเมิน</code>, <code className="text-emerald-400">เข้าสู่ระบบ (Login)</code>, <code className="text-emerald-400">ออกจากระบบ (Logout)</code>)</li>
                <li>คลิกเมนู <strong className="text-white">ส่วนขยาย (Extensions)</strong> &gt; <strong className="text-white">Apps Script</strong></li>
                <li>ลบโค้ดเดิมออกทั้งหมด แล้ววางโค้ดสคริปต์สแกนอัตโนมัติ (ขวามือ) ลงไป</li>
                <li>กดปุ่ม <strong className="text-white">บันทึก (Save icon)</strong> จากนั้นกดปุ่ม <strong className="text-white">การทำให้ใช้งานได้ (Deploy)</strong> &gt; <strong className="text-white">การทำให้ใช้งานได้ใหม่ (New deployment)</strong></li>
                <li>ในช่องผู้มีสิทธิ์เข้าถึง (Who has access) ต้องเปลี่ยนเป็น <strong className="text-emerald-400 font-bold">"Everyone (ทุกคน)"</strong> เสมอ! จากนั้นกด Deploy</li>
                <li>คัดลอก <strong className="text-white">URL ของเว็บแอป (Web App URL)</strong> ที่ได้ นำมาวางลงใน <strong>ช่องที่ 2 ด้านบน</strong></li>
              </ol>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-white flex justify-between items-center">
                <span>📋 โค้ด Apps Script (คัดลอกแล้วไปวางได้เลย):</span>
                <span className="text-[10px] text-gray-500">ระบบจะอัปเดตบรรทัดของนักเรียนคนเดิมอัตโนมัติ ไม่เพิ่มซ้ำ</span>
              </p>
              <pre className="bg-black/80 rounded-xl p-3 font-mono text-[10px] text-cyan-300 overflow-x-auto max-h-52 border border-white/5 leading-relaxed">
{`function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = {};
  try {
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }
  } catch (err) {}
  
  var id = data.id || e.parameter.id || ("ST-" + new Date().getTime());
  var name = data.name || e.parameter.name || "ไม่ระบุชื่อ";
  var role = data.role || e.parameter.role || "student";
  var learningStatus = data.learningStatus || e.parameter.learningStatus || "กำลังเรียน";
  var preTestScore = data.preTestScore !== undefined ? data.preTestScore : (e.parameter.preTestScore !== undefined ? e.parameter.preTestScore : "-");
  var postTestScore = data.postTestScore !== undefined ? data.postTestScore : (e.parameter.postTestScore !== undefined ? e.parameter.postTestScore : "-");
  var evaluation = data.evaluation || e.parameter.evaluation || "อยู่ระหว่างการศึกษา";
  var loginTime = data.loginTime || e.parameter.loginTime || new Date().toLocaleString("th-TH");
  var logoutTime = data.logoutTime || e.parameter.logoutTime || "-";
  
  var rows = sheet.getLastRow();
  var userRow = -1;
  if (rows > 1) {
    var names = sheet.getRange(2, 2, rows - 1, 1).getValues();
    for (var i = 0; i < names.length; i++) {
      if (names[i][0] === name) {
        userRow = i + 2;
        break;
      }
    }
  }
  
  if (userRow !== -1) {
    sheet.getRange(userRow, 1).setValue(id);
    sheet.getRange(userRow, 3).setValue(role === "admin" ? "ผู้ดูแลระบบ" : "นักศึกษา ปวช.");
    sheet.getRange(userRow, 4).setValue(learningStatus);
    if (preTestScore !== "-") sheet.getRange(userRow, 5).setValue(preTestScore);
    if (postTestScore !== "-") sheet.getRange(userRow, 6).setValue(postTestScore);
    sheet.getRange(userRow, 7).setValue(evaluation);
    sheet.getRange(userRow, 8).setValue(loginTime);
    sheet.getRange(userRow, 9).setValue(logoutTime);
  } else {
    sheet.appendRow([
      id, name, role === "admin" ? "ผู้ดูแลระบบ" : "นักศึกษา ปวช.",
      learningStatus, preTestScore, postTestScore, evaluation,
      loginTime, logoutTime
    ]);
  }
  return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}`}
              </pre>
            </div>
          </div>
        </div>

        {sheetUrl ? (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[11px] text-gray-400 font-medium">
                💡 คำแนะนำ: หากหน้าต่างแดชบอร์ดด้านล่างขึ้นแจ้งเตือนให้ Login แสดงว่าเบราว์เซอร์ของท่านยังไม่ผ่านการเข้าสู่ระบบ Google หรือลิงก์ Google Sheets ยังไม่ได้กดเปิดสิทธิ์แชร์ไฟล์เป็น "ทุกคนที่มีลิงก์เข้าถึงได้"
              </span>
              <button
                onClick={() => handleSaveSheetUrl('')}
                className="text-[10px] text-red-400 hover:text-red-300 hover:underline cursor-pointer font-bold self-end"
              >
                รีเซ็ตตารางแดชบอร์ด
              </button>
            </div>
            <div className="aspect-[16/9] md:aspect-[21/9] w-full rounded-2xl overflow-hidden border border-white/10 bg-slate-950/40 relative">
              <iframe
                src={convertToEmbedUrl(sheetUrl)}
                className="w-full h-full border-0"
                allowFullScreen
                title="Google Sheets Live Dashboard"
              ></iframe>
            </div>
          </div>
        ) : (
          <div className="py-10 text-center border border-dashed border-white/10 rounded-2xl bg-white/1">
            <FileSpreadsheet className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-xs font-semibold text-gray-400">ยังไม่ได้เชื่อมต่อแดชบอร์ด Google Sheets</p>
            <p className="text-[10px] text-gray-500 mt-1 max-w-md mx-auto leading-relaxed">
              กรุณานำลิงก์ Google Sheets ของคุณมาใส่ในกล่องรับข้อมูลข้อ 1 ด้านบน เพื่อดึงเอาตารางรายงานความคืบหน้ามาแสดงผลบนหน้านี้ได้โดยตรง
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper to extract sheet ID and convert to optimized iframe embed URL
function convertToEmbedUrl(url: string): string {
  if (!url) return '';
  const regExp = /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/;
  const match = url.match(regExp);
  if (match && match[1]) {
    return `https://docs.google.com/spreadsheets/d/${match[1]}/htmlembed?widget=true&headers=false&chrome=false`;
  }
  return url;
}
