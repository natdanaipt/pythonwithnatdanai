import React, { useState, useEffect, useRef } from 'react';
import { Play, CheckCircle, XCircle, AlertCircle, ArrowRight, Timer, Award, RotateCcw } from 'lucide-react';
import Swal from 'sweetalert2';
import { QuizQuestion } from '../types';
import { ALL_QUIZ_QUESTIONS } from '../data';

interface PostTestScreenProps {
  onComplete: (score: number) => void;
  savedScore: number | null;
}

interface ShuffledOption {
  text: string;
  originalIndex: number;
}

interface ShuffledQuestion {
  id: number;
  question: string;
  options: ShuffledOption[];
  correctShuffledIndex: number;
  explanation: string;
}

export default function PostTestScreen({ onComplete, savedScore }: PostTestScreenProps) {
  // Use the same 5 selected representative questions as the pre-test
  const baseQuestions: QuizQuestion[] = [
    ALL_QUIZ_QUESTIONS[0],
    ALL_QUIZ_QUESTIONS[4],
    ALL_QUIZ_QUESTIONS[5],
    ALL_QUIZ_QUESTIONS[6],
    ALL_QUIZ_QUESTIONS[7],
  ];

  const [hasStarted, setHasStarted] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState<ShuffledQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Prepare questions with shuffled options
  const initializeTest = () => {
    const prepared = baseQuestions.map(q => {
      // Create options mapped with their original index
      const mappedOptions = q.options.map((opt, idx) => ({
        text: opt,
        originalIndex: idx
      }));

      // Shuffle options randomly
      const shuffled = [...mappedOptions].sort(() => Math.random() - 0.5);

      // Find the index of the correct option in the new shuffled array
      const correctShuffledIdx = shuffled.findIndex(opt => opt.originalIndex === q.correctIndex);

      return {
        id: q.id,
        question: q.question,
        options: shuffled,
        correctShuffledIndex: correctShuffledIdx,
        explanation: q.explanation
      };
    });

    // We can also shuffle the question list itself!
    const shuffledQuestions = [...prepared].sort(() => Math.random() - 0.5);

    setActiveQuestions(shuffledQuestions);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setUserAnswers([]);
    setCorrectAnswersCount(0);
    setHasStarted(true);
  };

  useEffect(() => {
    if (hasStarted && !isSubmitted && currentIndex < activeQuestions.length) {
      setTimeLeft(20);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleTimeOut();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [hasStarted, currentIndex, isSubmitted]);

  const handleTimeOut = () => {
    setSelectedOption(-1);
    setIsSubmitted(true);
    setUserAnswers((prev) => [...prev, -1]);
    
    Swal.fire({
      icon: 'warning',
      title: 'หมดเวลา!',
      text: 'คุณตอบคำถามข้อนี้ไม่ทันเวลา 20 วินาทีที่กำหนด',
      timer: 2000,
      showConfirmButton: false,
      toast: true,
      position: 'top-end'
    });
  };

  const handleOptionSelect = (optionIdx: number) => {
    if (isSubmitted) return;
    setSelectedOption(optionIdx);
  };

  const handleAnswerSubmit = () => {
    if (selectedOption === null || isSubmitted) return;
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    setIsSubmitted(true);
    setUserAnswers((prev) => [...prev, selectedOption]);

    const currentQuestion = activeQuestions[currentIndex];
    if (selectedOption === currentQuestion.correctShuffledIndex) {
      setCorrectAnswersCount((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      // Completed Post-test!
      onComplete(correctAnswersCount);
    }
  };

  const triggerRetake = () => {
    Swal.fire({
      title: 'ต้องการทำแบบทดสอบอีกครั้ง?',
      text: 'คุณสามารถทำแบบทดสอบหลังเรียนซ้ำเพื่ออัปเกรดพัฒนาการและคะแนนสะสมของคุณได้!',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'ใช่, ทำแบบทดสอบอีกครั้ง',
      cancelButtonText: 'ยกเลิก',
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#64748b'
    }).then((result) => {
      if (result.isConfirmed) {
        initializeTest();
      }
    });
  };

  // Render completed summary state
  if (savedScore !== null && !hasStarted) {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 font-sans text-white">
        <div className="glass-panel rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden shine-effect">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
          
          <div className="w-20 h-20 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-full flex items-center justify-center mx-auto mb-5 float-effect">
            <Award className="w-10 h-10" />
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-yellow-400 to-amber-300 bg-clip-text text-transparent">
            แบบทดสอบหลังเรียนเสร็จสิ้นแล้ว
          </h2>
          <p className="text-gray-300 mt-2 text-sm sm:text-base">ขอชื่นชมในความตั้งใจศึกษาเรียนรู้ภาษาไพทอนของนักศึกษา!</p>
          
          <div className="my-6 p-4 bg-slate-900/60 rounded-xl max-w-xs mx-auto border border-slate-800">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">คะแนนเก็บจริง (Post-test Score)</p>
            <p className="text-4xl sm:text-5xl font-black text-emerald-400 mt-1">{savedScore} / 5</p>
            <p className="text-xs text-emerald-500 mt-1.5 font-medium">✓ บันทึกลงในระบบฐานข้อมูลแล้ว</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-sm mx-auto">
            <button
              onClick={triggerRetake}
              className="w-full py-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl font-bold text-xs sm:text-sm text-gray-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>ทำแบบสอบซ้ำเพื่อปรับปรุงคะแนน</span>
            </button>
            <button
              onClick={() => {
                // Click to view scores
                const sidebarBtn = document.querySelector('button[disabled*="false"]');
                if (sidebarBtn) {
                  // Direct score display can trigger via click
                }
              }}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>ไปตรวจสอบวิเคราะห์ผลคะแนน</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!hasStarted) {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 font-sans text-white">
        <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden shine-effect">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600/10 border border-blue-500/20 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-5 float-effect">
              <Award className="w-8 h-8" />
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              แบบทดสอบหลังเรียน (Post-test)
            </h2>
            <p className="text-sm text-gray-300 mt-2 max-w-md mx-auto">
              ทำแบบทดสอบเพื่อเก็บคะแนนจริงและเปรียบเทียบสถิติพัฒนาการหลังจากศึกษาใบความรู้ สื่อวิดีโอ และทำกิจกรรมครบถ้วนแล้ว
            </p>
          </div>

          <div className="my-6 border-y border-slate-800/80 py-5 space-y-3.5 text-sm max-w-md mx-auto">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <p className="text-gray-300">
                <span className="font-bold text-white">ข้อบังคับความยาก:</span> คำถามเดียวกับช่วงเริ่มต้น แต่ <span className="text-yellow-400 font-bold">ลำดับคำถามและตำแหน่งตัวเลือกจะสลับสับเปลี่ยนทั้งหมด</span>
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Timer className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
              <p className="text-gray-300"><span className="font-bold text-white">ระเบียบจับเวลา:</span> มีเวลาในการตอบเพียงข้อละ <span className="font-bold text-yellow-400">20 วินาที</span> เช่นเดิม</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-gray-300"><span className="font-bold text-white">เงื่อนไขการผ่านประเมิน:</span> นักศึกษาสามารถกลับมาทำซ้ำเมื่อใดก็ได้เพื่อปรับปรุงผลคะแนนให้ดีขึ้นตามความพอใจ</p>
            </div>
          </div>

          <button
            onClick={initializeTest}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:scale-[1.02] hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 mx-auto"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>เริ่มทำแบบทดสอบเก็บคะแนนหลังเรียน</span>
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = activeQuestions[currentIndex];
  const progressPercent = ((currentIndex + 1) / activeQuestions.length) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto p-4 font-sans text-white">
      {/* Progress & Header */}
      <div className="flex justify-between items-center text-sm text-gray-400 mb-2">
        <span className="font-semibold text-emerald-400">ข้อที่ {currentIndex + 1} จาก {activeQuestions.length}</span>
        <span>ความก้าวหน้า {Math.round(progressPercent)}%</span>
      </div>
      <div className="w-full bg-slate-900 h-2.5 rounded-full mb-6 overflow-hidden border border-slate-800">
        <div 
          className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-350"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      {/* Main Question Card */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-800/80 relative">
        {/* Timer Box */}
        {!isSubmitted && (
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/50 text-yellow-400 text-xs font-bold font-mono">
            <Timer className={`w-4 h-4 ${timeLeft <= 5 ? 'animate-bounce text-red-400' : 'text-yellow-400'}`} />
            <span className={timeLeft <= 5 ? 'text-red-400' : ''}>{timeLeft} วินาที</span>
          </div>
        )}

        <span className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-md border border-emerald-500/20 mb-4 uppercase">
          โพสต์เทสต์เกณฑ์เก็บคะแนน
        </span>

        <h3 className="text-lg sm:text-xl font-bold leading-snug mb-6 pr-12">
          {currentQuestion.question}
        </h3>

        {/* Options List */}
        <div className="space-y-3.5 mb-6">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctShuffledIndex;
            
            let btnClass = 'bg-slate-900/30 border-slate-800 text-gray-300 hover:bg-slate-900/80 hover:border-slate-700';
            
            if (isSubmitted) {
              if (isCorrect) {
                btnClass = 'bg-emerald-950/40 border-emerald-500 text-emerald-200';
              } else if (isSelected) {
                btnClass = 'bg-red-950/40 border-red-500 text-red-200';
              } else {
                btnClass = 'opacity-55 bg-slate-950/10 border-slate-950 text-gray-500';
              }
            } else if (isSelected) {
              btnClass = 'bg-emerald-950/30 border-emerald-500 text-emerald-200';
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between group ${btnClass}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-bold shrink-0 transition-colors ${
                    isSubmitted && isCorrect 
                      ? 'bg-emerald-500 text-white' 
                      : isSubmitted && isSelected 
                      ? 'bg-red-500 text-white'
                      : isSelected 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-slate-800 text-gray-400 group-hover:bg-slate-700 group-hover:text-white'
                  }`}>
                    {String.fromCharCode(3555 + idx)}
                  </span>
                  <span>{option.text}</span>
                </div>
                {isSubmitted && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 ml-2" />}
                {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-400 shrink-0 ml-2" />}
              </button>
            );
          })}
        </div>

        {/* Action Button */}
        {!isSubmitted ? (
          <button
            disabled={selectedOption === null}
            onClick={handleAnswerSubmit}
            className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              selectedOption !== null
                ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/10 hover:from-emerald-500 hover:to-teal-400 hover:scale-[1.01]'
                : 'bg-slate-800 border border-slate-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            <span>ส่งคำตอบเพื่อบันทึกผลคะแนน</span>
          </button>
        ) : (
          <div className="space-y-4">
            {/* Feedback & Detailed Explanation */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 text-xs leading-relaxed">
              <p className="font-bold text-emerald-400 text-xs flex items-center gap-1.5 mb-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>ผลประเมินย้อนกลับ:</span>
              </p>
              <p className="text-gray-300 font-medium">
                {selectedOption === -1 
                  ? `ตอบไม่ทันเวลา! ตัวเลือกที่ถูกต้องคือ: ข้อ "${String.fromCharCode(3555 + currentQuestion.correctShuffledIndex)}" - ${currentQuestion.options[currentQuestion.correctShuffledIndex].text}`
                  : selectedOption === currentQuestion.correctShuffledIndex 
                  ? 'เก่งมากครับ! ตอบคำถามข้อนี้ได้ถูกต้องสมบูรณ์' 
                  : `คำตอบยังไม่ถูกต้อง! เฉลยที่แท้จริงคือ ข้อ "${String.fromCharCode(3555 + currentQuestion.correctShuffledIndex)}"`
                }
              </p>
              <p className="text-gray-400 mt-2 text-[11px] leading-relaxed border-t border-slate-800 pt-1.5">
                {currentQuestion.explanation}
              </p>
            </div>

            <button
              onClick={handleNextQuestion}
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl hover:from-emerald-400 hover:to-teal-400 shadow-lg shadow-emerald-500/10 transition-all cursor-pointer flex items-center justify-center gap-2 group hover:scale-[1.01]"
            >
              <span>{currentIndex === activeQuestions.length - 1 ? 'รันประมวลผลสรุปคะแนน' : 'ทำข้อถัดไป'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
