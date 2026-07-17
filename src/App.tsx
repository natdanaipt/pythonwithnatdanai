import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { User, Role, LearningStatus, StudentLog } from './types';
import LoginScreen from './components/LoginScreen';
import Sidebar from './components/Sidebar';
import OverviewScreen from './components/OverviewScreen';
import PreTestScreen from './components/PreTestScreen';
import ContentScreen from './components/ContentScreen';
import PracticeScreen from './components/PracticeScreen';
import PostTestScreen from './components/PostTestScreen';
import ScoreScreen from './components/ScoreScreen';
import AdminScreen from './components/AdminScreen';
import { logToGoogleSheets } from './utils/logger';

// Initial pre-populated high scores for Leaderboard
const SEED_LEADERBOARD = [
  { name: 'กิตติศักดิ์ พูลทวี (ปวช.2)', role: 'student', score: 5, date: '16/7/2026, 13:20:11' },
  { name: 'สิรินทรา แก้วตา (ปวช.1)', role: 'student', score: 5, date: '16/7/2026, 14:05:42' },
  { name: 'ณัฐดนัย โพธิ์ทอง (ปวช.1)', role: 'student', score: 4, date: '16/7/2026, 15:45:00' },
  { name: 'อรพรรณ สุขุม (ปวช.2)', role: 'student', score: 4, date: '16/7/2026, 16:12:10' },
  { name: 'วุฒิชัย มีธรรม (ปวช.3)', role: 'student', score: 3, date: '16/7/2026, 17:30:15' }
];

// Initial mock student logs for Admin view (Google Sheets schema sync)
const SEED_LOGS: StudentLog[] = [
  { 
    id: 'ST-1001', 
    name: 'กิตติศักดิ์ พูลทวี (ปวช.2)', 
    role: 'student', 
    learningStatus: 'เรียนจบ', 
    preTestScore: 2, 
    postTestScore: 5, 
    evaluation: 'ก่อนเรียน: 2/5, หลังเรียน: 5/5, พัฒนาการ: +60% (ดีเยี่ยม)', 
    loginTime: '16/7/2026, 12:45:10', 
    logoutTime: '16/7/2026, 13:20:11' 
  },
  { 
    id: 'ST-1002', 
    name: 'สิรินทรา แก้วตา (ปวช.1)', 
    role: 'student', 
    learningStatus: 'เรียนจบ', 
    preTestScore: 3, 
    postTestScore: 5, 
    evaluation: 'ก่อนเรียน: 3/5, หลังเรียน: 5/5, พัฒนาการ: +40% (ดีเยี่ยม)', 
    loginTime: '16/7/2026, 13:10:00', 
    logoutTime: '16/7/2026, 14:05:42' 
  },
  { 
    id: 'ST-1003', 
    name: 'ณัฐดนัย โพธิ์ทอง (ปวช.1)', 
    role: 'student', 
    learningStatus: 'เรียนจบ', 
    preTestScore: 2, 
    postTestScore: 4, 
    evaluation: 'ก่อนเรียน: 2/5, หลังเรียน: 4/5, พัฒนาการ: +40% (ดีมาก)', 
    loginTime: '16/7/2026, 15:00:22', 
    logoutTime: '16/7/2026, 15:45:00' 
  },
  { 
    id: 'ST-1004', 
    name: 'อรพรรณ สุขุม (ปวช.2)', 
    role: 'student', 
    learningStatus: 'เรียนจบ', 
    preTestScore: 1, 
    postTestScore: 4, 
    evaluation: 'ก่อนเรียน: 1/5, หลังเรียน: 4/5, พัฒนาการ: +60% (ดีมาก)', 
    loginTime: '16/7/2026, 15:30:15', 
    logoutTime: '16/7/2026, 16:12:10' 
  },
  { 
    id: 'ST-1005', 
    name: 'วุฒิชัย มีธรรม (ปวช.3)', 
    role: 'student', 
    learningStatus: 'กำลังเรียน', 
    preTestScore: 2, 
    postTestScore: 3, 
    evaluation: 'ก่อนเรียน: 2/5 (กำลังเรียนรู้อยู่ในระบบ)', 
    loginTime: '16/7/2026, 17:01:00', 
    logoutTime: '-' 
  }
];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentScreen, setCurrentScreen] = useState<string>('login');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Lists for local updating state
  const [logs, setLogs] = useState<StudentLog[]>(SEED_LOGS);
  const [leaderboard, setLeaderboard] = useState<typeof SEED_LEADERBOARD>(SEED_LEADERBOARD);

  // Trigger login process
  const handleLogin = async (name: string, role: Role) => {
    const timestamp = new Date().toLocaleString('th-TH');
    
    const newUser: User = {
      name,
      role,
      learningStatus: 'กำลังเรียน',
      preTestScore: null,
      postTestScore: null,
      completedTabs: [],
      loginTime: timestamp
    };

    setUser(newUser);
    setCurrentScreen('overview');

    // Create a student session logger payload to Google Sheets automatically
    const logPayload: StudentLog = {
      id: `ST-${Date.now().toString().slice(-6)}`,
      name: newUser.name,
      role: newUser.role,
      learningStatus: 'กำลังเรียน',
      preTestScore: '-',
      postTestScore: '-',
      evaluation: 'เริ่มต้นเข้าใช้งานบทเรียนออนไลน์',
      loginTime: timestamp,
      logoutTime: '-'
    };

    // Update locally
    setLogs(prev => [logPayload, ...prev]);

    // Send to Google sheets
    await logToGoogleSheets(logPayload);
  };

  // Trigger logout process
  const handleLogout = async () => {
    if (!user) return;

    const confirmRes = await Swal.fire({
      title: 'ต้องการออกจากระบบ?',
      text: 'ระบบจะจัดทำรายงานความคืบหน้าครั้งสุดท้ายลงสู่ Google Sheet ก่อนปิดเซสชันใช้งาน',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'ใช่, ออกจากระบบ',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b'
    });

    if (!confirmRes.isConfirmed) return;

    const timestamp = new Date().toLocaleString('th-TH');
    
    // Create logout payload
    const evalStr = user.postTestScore !== null
      ? `ก่อนเรียน: ${user.preTestScore}/5, หลังเรียน: ${user.postTestScore}/5 (เรียนจบสมบูรณ์)`
      : user.preTestScore !== null
      ? `ก่อนเรียน: ${user.preTestScore}/5, ศึกษาใบงาน (${user.completedTabs.length}/8)`
      : `เข้าสู่ระบบและสำรวจบทเรียนย่อย`;

    const logoutPayload: Partial<StudentLog> = {
      name: user.name,
      role: user.role,
      learningStatus: user.learningStatus,
      preTestScore: user.preTestScore !== null ? user.preTestScore : '-',
      postTestScore: user.postTestScore !== null ? user.postTestScore : '-',
      evaluation: evalStr,
      loginTime: user.loginTime,
      logoutTime: timestamp
    };

    // Show loading and submit
    await logToGoogleSheets(logoutPayload);

    // Reset States
    setUser(null);
    setCurrentScreen('login');
    setMobileSidebarOpen(false);
  };

  // Handle completion of the Pre-test
  const handlePreTestComplete = async (score: number) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      preTestScore: score,
    };
    setUser(updatedUser);

    Swal.fire({
      icon: 'success',
      title: 'ปลดล็อกบทเรียนแล้ว!',
      text: `แบบทดสอบก่อนเรียนของคุณบันทึกสำเร็จ (${score} / 5 คะแนน) แหล่งข้อมูลและแท็บเรียนรู้ทั้งหมดได้รับการปลดล็อกเรียบร้อย`,
      confirmButtonColor: '#3b82f6'
    }).then(() => {
      setCurrentScreen('content'); // Proceed to content tabs immediately
    });

    // Sync to Sheets
    const payload: Partial<StudentLog> = {
      name: user.name,
      role: user.role,
      learningStatus: 'กำลังเรียน',
      preTestScore: score,
      evaluation: `ทำแบบทดสอบก่อนเรียนได้คะแนน: ${score}/5`
    };

    // Update locally
    setLogs(prev => prev.map(l => l.name === user.name ? { ...l, preTestScore: score, evaluation: payload.evaluation! } : l));

    await logToGoogleSheets(payload);
  };

  // Handle completion of individual Content Tabs (1 to 8)
  const handleTabComplete = (tabId: number) => {
    if (!user) return;

    if (!user.completedTabs.includes(tabId)) {
      const updatedTabs = [...user.completedTabs, tabId];
      setUser({
        ...user,
        completedTabs: updatedTabs
      });
    }
  };

  // Callback when all 8 tabs completed
  const handleAllTabsCompleted = () => {
    Swal.fire({
      icon: 'success',
      title: 'เรียนรู้ครบทุกแท็บเนื้อหาแล้ว!',
      text: 'ยินดีด้วย! คุณได้ศึกษาใบความรู้ สื่อวิดีโอ และทำการตอบคำถามครบทั้ง 8 แหล่งเรียนรู้แล้ว ระบบปลดล็อกแบบทดสอบหลังเรียน (Post-test) เรียบร้อย',
      confirmButtonColor: '#10b981'
    });
  };

  // Callback when interactive games completed
  const handlePracticeComplete = () => {
    // Optional additional states, games can be marked as complete
  };

  // Handle completion of the Post-test
  const handlePostTestComplete = async (score: number) => {
    if (!user) return;

    const timestamp = new Date().toLocaleString('th-TH');
    const preScore = user.preTestScore !== null ? user.preTestScore : 0;
    const scoreDiff = score - preScore;
    const diffPercent = Math.round((scoreDiff / 5) * 100);

    let devStr = '';
    if (scoreDiff > 0) {
      devStr = `ดีเยี่ยม คะแนนเพิ่มขึ้น +${scoreDiff} (+${diffPercent}%)`;
    } else if (score === 5 && preScore === 5) {
      devStr = 'ดีเลิศ รักษาคะแนนเต็มคงที่';
    } else {
      devStr = `คงที่ (${score}/5)`;
    }

    const evaluationText = `ก่อนเรียน: ${preScore}/5, หลังเรียน: ${score}/5, พัฒนาการ: ${devStr}`;

    const updatedUser: User = {
      ...user,
      postTestScore: score,
      learningStatus: 'เรียนจบ'
    };
    setUser(updatedUser);

    // Update leaderboard locally
    const isNameInLeaderboard = leaderboard.some(l => l.name === user.name);
    if (!isNameInLeaderboard) {
      setLeaderboard(prev => [
        ...prev,
        { name: user.name, role: user.role, score: score, date: timestamp }
      ]);
    } else {
      setLeaderboard(prev => prev.map(l => l.name === user.name ? { ...l, score: Math.max(l.score, score), date: timestamp } : l));
    }

    // Update Logs locally
    setLogs(prev => prev.map(l => l.name === user.name 
      ? { ...l, postTestScore: score, learningStatus: 'เรียนจบ', evaluation: evaluationText } 
      : l
    ));

    // Send final progress logs to Sheets
    const payload: Partial<StudentLog> = {
      name: user.name,
      role: user.role,
      learningStatus: 'เรียนจบ',
      preTestScore: preScore,
      postTestScore: score,
      evaluation: evaluationText,
    };

    await logToGoogleSheets(payload);

    // Go to scores tab
    setCurrentScreen('score');
  };

  // Lock logic controls based on study flow sequences
  const progressLocked = {
    content: user ? user.preTestScore === null : true, // Lock content until Pre-test is done
    practice: user ? user.preTestScore === null || user.completedTabs.length < 8 : true, // Lock until studied all 8 tabs
    postTest: user ? user.preTestScore === null || user.completedTabs.length < 8 : true, // Lock until studied all 8 tabs
    score: user ? user.postTestScore === null : true // Lock evaluation score until Post-test is done
  };

  return (
    <div className="min-h-screen bg-[#0A0C10] text-[#F8FAFC] flex flex-col justify-between relative overflow-hidden font-sans select-none">
      
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] pulse-bg"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px] pulse-bg" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-[30%] left-[20%] w-[35%] h-[35%] bg-indigo-500/5 rounded-full blur-[100px] pulse-bg" style={{ animationDelay: '6s' }}></div>
      </div>

      {/* Main Orchestrator */}
      {currentScreen === 'login' ? (
        <div className="z-10 flex-1 flex items-center justify-center">
          <LoginScreen 
            onLogin={handleLogin} 
          />
        </div>
      ) : (
        <div className="flex flex-col md:flex-row h-screen w-full overflow-hidden z-10">
          
          {/* Left Sidebar */}
          <Sidebar
            currentScreen={currentScreen}
            onScreenChange={setCurrentScreen}
            userRole={user?.role || 'student'}
            progressLocked={progressLocked}
            userName={user?.name || 'นักศึกษา'}
            onLogout={handleLogout}
            isOpen={mobileSidebarOpen}
            setIsOpen={setMobileSidebarOpen}
          />

          {/* Right Main Content Panel */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-black/10 backdrop-blur-3xl">
            {currentScreen === 'overview' && (
              <OverviewScreen
                userName={user?.name || ''}
                onStartStudy={() => setCurrentScreen(user?.preTestScore === null ? 'pretest' : 'content')}
                isPretestCompleted={user?.preTestScore !== null}
                leaderboard={leaderboard}
              />
            )}

            {currentScreen === 'pretest' && (
              <PreTestScreen
                onComplete={handlePreTestComplete}
                savedScore={user?.preTestScore || null}
              />
            )}

            {currentScreen === 'content' && (
              <ContentScreen
                completedTabs={user?.completedTabs || []}
                onTabComplete={handleTabComplete}
                onAllCompleted={handleAllTabsCompleted}
              />
            )}

            {currentScreen === 'practice' && (
              <PracticeScreen
                onComplete={handlePracticeComplete}
                savedStatus={user?.postTestScore !== null}
              />
            )}

            {currentScreen === 'posttest' && (
              <PostTestScreen
                onComplete={handlePostTestComplete}
                savedScore={user?.postTestScore || null}
              />
            )}

            {currentScreen === 'score' && (
              <ScoreScreen
                userName={user?.name || ''}
                preScore={user?.preTestScore || null}
                postScore={user?.postTestScore || null}
                learningStatus={user?.learningStatus || 'ยังไม่เรียน'}
                completedTabsCount={user?.completedTabs.length || 0}
              />
            )}

            {currentScreen === 'admin' && (
              <AdminScreen logs={logs} />
            )}
          </main>
        </div>
      )}
    </div>
  );
}
