import React, { useState } from 'react';
import { 
  Dices, 
  Gamepad2, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  RefreshCw, 
  Terminal,
  Play
} from 'lucide-react';
import Swal from 'sweetalert2';
import { PRACTICE_MATCH_ITEMS, CODE_ORDER_GAMES } from '../data';
import { MatchItem, CodeOrderGame, CodeBlockLine } from '../types';

interface PracticeScreenProps {
  onComplete: () => void;
  savedStatus: boolean;
}

export default function PracticeScreen({ onComplete, savedStatus }: PracticeScreenProps) {
  const [activeGameMode, setActiveGameMode] = useState<'match' | 'order'>('match');

  // MATCH GAME STATE
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [selectedDef, setSelectedDef] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({}); // Term ID -> Def ID
  const [wrongFlashTerm, setWrongFlashTerm] = useState<string | null>(null);
  const [wrongFlashDef, setWrongFlashDef] = useState<string | null>(null);
  const [termList, setTermList] = useState<MatchItem[]>(() => [...PRACTICE_MATCH_ITEMS].sort(() => Math.random() - 0.5));
  const [defList, setDefList] = useState<MatchItem[]>(() => [...PRACTICE_MATCH_ITEMS].sort(() => Math.random() - 0.5));

  // CODE ORDER GAME STATE
  const [gameIdx, setGameIdx] = useState(0);
  const currentGame: CodeOrderGame = CODE_ORDER_GAMES[gameIdx];
  const [orderedLines, setOrderedLines] = useState<CodeBlockLine[]>(() => [...currentGame.lines]);
  const [showConsoleResult, setShowConsoleResult] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState('');
  const [orderGameCompleted, setOrderGameCompleted] = useState(false);

  // Restart match game
  const resetMatchGame = () => {
    setSelectedTerm(null);
    setSelectedDef(null);
    setMatches({});
    setTermList([...PRACTICE_MATCH_ITEMS].sort(() => Math.random() - 0.5));
    setDefList([...PRACTICE_MATCH_ITEMS].sort(() => Math.random() - 0.5));
  };

  // Handle click on match term node
  const handleTermSelect = (id: string) => {
    if (matches[id]) return; // Already matched
    
    if (selectedTerm === id) {
      setSelectedTerm(null);
      return;
    }
    
    setSelectedTerm(id);
    checkMatch(id, selectedDef);
  };

  // Handle click on match definition node
  const handleDefSelect = (id: string) => {
    // Check if this ID is already in any match
    const isAlreadyMatched = Object.values(matches).includes(id);
    if (isAlreadyMatched) return;

    if (selectedDef === id) {
      setSelectedDef(null);
      return;
    }

    setSelectedDef(id);
    checkMatch(selectedTerm, id);
  };

  const checkMatch = (termId: string | null, defId: string | null) => {
    if (!termId || !defId) return;

    if (termId === defId) {
      // Correct Match!
      setMatches(prev => ({ ...prev, [termId]: defId }));
      setSelectedTerm(null);
      setSelectedDef(null);
      
      const updatedMatchesCount = Object.keys(matches).length + 1;
      if (updatedMatchesCount === PRACTICE_MATCH_ITEMS.length) {
        Swal.fire({
          icon: 'success',
          title: 'จับคู่เรียบร้อยครบทุกคำศัพท์!',
          text: 'เก่งมากครับนักศึกษา! คุณผ่านด่านความเข้าใจเรื่องคำศัพท์แล้ว',
          confirmButtonText: 'ไปเล่นเกมเขียนโค้ดถัดไป',
          confirmButtonColor: '#10b981'
        }).then(() => {
          setActiveGameMode('order');
        });
      }
    } else {
      // Wrong Match! Trigger red warning flash
      setWrongFlashTerm(termId);
      setWrongFlashDef(defId);
      setSelectedTerm(null);
      setSelectedDef(null);

      setTimeout(() => {
        setWrongFlashTerm(null);
        setWrongFlashDef(null);
      }, 800);
    }
  };

  // CODE ORDER GAME ACTIONS
  const moveLine = (index: number, direction: 'up' | 'down') => {
    const newLines = [...orderedLines];
    if (direction === 'up' && index > 0) {
      const temp = newLines[index];
      newLines[index] = newLines[index - 1];
      newLines[index - 1] = temp;
    } else if (direction === 'down' && index < newLines.length - 1) {
      const temp = newLines[index];
      newLines[index] = newLines[index + 1];
      newLines[index + 1] = temp;
    }
    setOrderedLines(newLines);
  };

  const checkCodeOrder = () => {
    const currentOrderIds = orderedLines.map(line => line.id);
    const correctOrderIds = currentGame.correctOrder;

    const isCorrect = currentOrderIds.length === correctOrderIds.length && 
                      currentOrderIds.every((id, idx) => id === correctOrderIds[idx]);

    if (isCorrect) {
      setShowConsoleResult(true);
      if (currentGame.id === 'game_1') {
        setConsoleOutput('ห้ามากกว่าสาม');
      } else {
        setConsoleOutput('สวัสดีคุณ สมชาย\nบรรทัดที่ 2');
      }

      Swal.fire({
        icon: 'success',
        title: 'รันโค้ดโปรแกรมสำเร็จ!',
        text: 'ผลการประกอบโค้ดถูกต้องตามหลักไวยากรณ์ภาษาไพทอน',
        confirmButtonColor: '#10b981'
      });

      if (gameIdx < CODE_ORDER_GAMES.length - 1) {
        setOrderGameCompleted(true);
      } else {
        onComplete();
        Swal.fire({
          icon: 'success',
          title: 'เสร็จสิ้นภารกิจฝึกทักษะทั้งหมด!',
          text: 'ยินดีด้วยนักศึกษา ปวช. คุณสามารถทำกิจกรรมผ่านและปลดล็อกแบบทดสอบหลังเรียน (Post-test) สำเร็จแล้ว!',
          confirmButtonColor: '#3b82f6'
        });
      }
    } else {
      Swal.fire({
        icon: 'error',
        title: 'โค้ดผิดพลาด (SyntaxError)',
        text: 'ลำดับของโค้ดหรือการเยื้องวรรคยังไม่ถูกต้องตามระเบียบภาษาไพทอน ลองสลับตำแหน่งบล็อกใหม่อีกครั้งนะ',
        confirmButtonColor: '#ef4444'
      });
    }
  };

  const nextOrderGame = () => {
    const nextIdx = gameIdx + 1;
    if (nextIdx < CODE_ORDER_GAMES.length) {
      setGameIdx(nextIdx);
      setOrderedLines([...CODE_ORDER_GAMES[nextIdx].lines]);
      setShowConsoleResult(false);
      setConsoleOutput('');
      setOrderGameCompleted(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-2 sm:p-4 md:p-6 font-sans text-white">
      {/* Upper Mode Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-cyan-400" />
            <span>🎮 กิจกรรมฝึกปฏิบัติ (Python Practice Playground)</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            ทบทวนหลักการติดตั้งเครื่องมือและการพิมพ์โครงสร้างไวยากรณ์ผ่านเกมจำลองสนุก ๆ
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveGameMode('match')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              activeGameMode === 'match'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            เกมจับคู่คำศัพท์
          </button>
          <button
            onClick={() => setActiveGameMode('order')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              activeGameMode === 'order'
                ? 'bg-blue-600 text-white shadow'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            เกมเรียงรหัสโค้ด
          </button>
        </div>
      </div>

      {/* GAME MODE 1: VOCABULARY MATCHING GAME */}
      {activeGameMode === 'match' && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800/80 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl"></div>
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="bg-blue-500/15 p-2 rounded-xl text-blue-400">
                <Dices className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-sm sm:text-base">เกมจับคู่ทฤษฎีบทเรียน (Term Matching)</h3>
                <p className="text-[10px] text-gray-400">วิธีเล่น: คลิกชื่อคำศัพท์ฝั่งซ้าย และคลิกคำจำกัดความที่สอดคล้องกันฝั่งขวา</p>
              </div>
            </div>

            <button 
              onClick={resetMatchGame}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-xs font-semibold cursor-pointer text-gray-300"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>เริ่มใหม่</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mt-6">
            {/* Left Terms Column */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 py-2 px-3.5 rounded-lg">
                คำศัพท์ภาษาไพทอน (Python Terms)
              </p>
              {termList.map((term) => {
                const isMatched = matches[term.id] !== undefined;
                const isSelected = selectedTerm === term.id;
                const isWrong = wrongFlashTerm === term.id;

                let nodeStyle = 'bg-slate-900/40 border-slate-800/80 text-gray-300 hover:bg-slate-900 hover:border-slate-700';
                
                if (isMatched) {
                  nodeStyle = 'bg-emerald-950/20 border-emerald-500/40 text-emerald-400 cursor-not-allowed';
                } else if (isWrong) {
                  nodeStyle = 'bg-red-950 border-red-500 text-red-300 animate-shake';
                } else if (isSelected) {
                  nodeStyle = 'bg-cyan-950/40 border-cyan-400 text-cyan-300 scale-[1.02] shadow';
                }

                return (
                  <button
                    key={term.id}
                    disabled={isMatched}
                    onClick={() => handleTermSelect(term.id)}
                    className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex items-center justify-between cursor-pointer group ${nodeStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${
                        isMatched ? 'bg-emerald-400' : isSelected ? 'bg-cyan-400 animate-ping' : 'bg-slate-700 group-hover:bg-cyan-500'
                      }`}></span>
                      <span>{term.term}</span>
                    </div>
                    {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Right Definitions Column */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 py-2 px-3.5 rounded-lg">
                คำนิยาม / ความหมาย (Definitions)
              </p>
              {defList.map((def) => {
                // Check if this option has been matched
                const isMatched = Object.values(matches).includes(def.id);
                const isSelected = selectedDef === def.id;
                const isWrong = wrongFlashDef === def.id;

                let nodeStyle = 'bg-slate-900/40 border-slate-800/80 text-gray-300 hover:bg-slate-900 hover:border-slate-700';

                if (isMatched) {
                  nodeStyle = 'bg-emerald-950/20 border-emerald-500/40 text-emerald-400 cursor-not-allowed';
                } else if (isWrong) {
                  nodeStyle = 'bg-red-950 border-red-500 text-red-300 animate-shake';
                } else if (isSelected) {
                  nodeStyle = 'bg-yellow-950/40 border-yellow-500 text-yellow-300 scale-[1.02] shadow';
                }

                return (
                  <button
                    key={def.id}
                    disabled={isMatched}
                    onClick={() => handleDefSelect(def.id)}
                    className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-semibold transition-all flex items-center justify-between cursor-pointer group ${nodeStyle}`}
                  >
                    <div className="flex items-center gap-3 leading-relaxed">
                      <span className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${
                        isMatched ? 'bg-emerald-400' : isSelected ? 'bg-yellow-400 animate-ping' : 'bg-slate-700 group-hover:bg-yellow-500'
                      }`}></span>
                      <span className="text-xs">{def.definition}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* GAME MODE 2: CODE BLOCK ORDERING GAME */}
      {activeGameMode === 'order' && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800/80 shadow-2xl relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"></div>

          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500/15 p-2 rounded-xl text-emerald-400">
                <Cpu className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-bold text-sm sm:text-base">{currentGame.title}</h3>
                <p className="text-[10px] text-gray-400">ความยาก: ระดับ ปวช. เริ่มต้นเขียนไวยากรณ์</p>
              </div>
            </div>
            
            <span className="text-xs font-bold text-gray-500">ด่าน {gameIdx + 1} จาก {CODE_ORDER_GAMES.length}</span>
          </div>

          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-gray-300 bg-slate-900/60 p-4 rounded-xl border border-slate-800 leading-relaxed">
              <span className="font-bold text-cyan-400">รายละเอียดโจทย์:</span> {currentGame.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4">
              {/* Left Blocks Layout */}
              <div className="md:col-span-7 space-y-3">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">จัดเรียงแถวบล็อกคำสั่ง (รหัสต้นฉบับ)</p>
                {orderedLines.map((line, index) => (
                  <div
                    key={line.id}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all text-xs sm:text-sm"
                  >
                    {/* Up/Down buttons */}
                    <div className="flex flex-col gap-1 shrink-0">
                      <button
                        disabled={index === 0}
                        onClick={() => moveLine(index, 'up')}
                        className={`p-1 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-gray-300 cursor-pointer ${index === 0 ? 'opacity-30 cursor-not-allowed' : ''}`}
                        title="เลื่อนขึ้น"
                      >
                        ▲
                      </button>
                      <button
                        disabled={index === orderedLines.length - 1}
                        onClick={() => moveLine(index, 'down')}
                        className={`p-1 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 text-gray-300 cursor-pointer ${index === orderedLines.length - 1 ? 'opacity-30 cursor-not-allowed' : ''}`}
                        title="เลื่อนลง"
                      >
                        ▼
                      </button>
                    </div>

                    {/* Code view */}
                    <div className="flex-1 font-mono text-gray-200 select-none flex items-center pr-2 py-1 bg-black/40 border border-slate-950 rounded-lg overflow-x-auto">
                      <span 
                        className="text-gray-500 mr-2.5 ml-2 font-semibold select-none text-[11px] shrink-0"
                        style={{ width: '12px' }}
                      >
                        {index + 1}
                      </span>
                      <pre className="font-semibold text-xs sm:text-sm" style={{ paddingLeft: `${line.indent * 20}px` }}>
                        {line.text}
                      </pre>
                    </div>
                  </div>
                ))}

                {/* Submit Compilation Check */}
                <div className="flex justify-end pt-3">
                  <button
                    onClick={checkCodeOrder}
                    className="py-3 px-6 bg-gradient-to-r from-emerald-600 to-cyan-500 text-white text-xs sm:text-sm font-bold rounded-xl shadow-lg hover:from-emerald-500 hover:to-cyan-400 cursor-pointer transition-all flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>ตรวจสอบความถูกต้องของรหัสโค้ด (Compile)</span>
                  </button>
                </div>
              </div>

              {/* Right Mock Console output */}
              <div className="md:col-span-5 flex flex-col justify-between space-y-4">
                <div className="flex-1 flex flex-col">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">หน้าต่างจำลองการทำงาน (Terminal Console)</p>
                  <div className="flex-1 bg-black rounded-xl border border-slate-800 p-4 font-mono text-xs sm:text-sm text-green-400 min-h-[160px] flex flex-col justify-between">
                    <div>
                      <p className="text-gray-500">C:\\Users\\Students\\python hello.py</p>
                      {showConsoleResult ? (
                        <pre className="text-white mt-3 font-semibold leading-relaxed animate-pulse">
                          {consoleOutput}
                        </pre>
                      ) : (
                        <p className="text-slate-600 italic mt-3 text-[11px]">อยู่ระหว่างรอการประมวลผลโค้ดที่ถูกต้อง...</p>
                      )}
                    </div>
                    {showConsoleResult && (
                      <p className="text-emerald-500 text-[10px] mt-2 text-right">Process finished with exit code 0</p>
                    )}
                  </div>
                </div>

                {/* Load Next Game levels */}
                {orderGameCompleted && (
                  <button
                    onClick={nextOrderGame}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer group"
                  >
                    <span>ไปทำโจทย์การเรียนข้อถัดไป</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
