import React, { useState, useEffect, useRef } from 'react';
import { Play, CheckCircle, XCircle, AlertCircle, ArrowRight, Timer, Brain } from 'lucide-react';
import Swal from 'sweetalert2';
import { QuizQuestion } from '../types';
import { ALL_QUIZ_QUESTIONS } from '../data';

interface PreTestScreenProps {
  onComplete: (score: number) => void;
  savedScore: number | null;
}

export default function PreTestScreen({ onComplete, savedScore }: PreTestScreenProps) {
  // Use 5 selected representative questions from the question database for consistency
  const activeQuestions: QuizQuestion[] = [
    ALL_QUIZ_QUESTIONS[0], // What type of language is Python?
    ALL_QUIZ_QUESTIONS[4], // Most important step in Windows setup (PATH)
    ALL_QUIZ_QUESTIONS[5], // Block definition (Indentation)
    ALL_QUIZ_QUESTIONS[6], // Single-line comment (#)
    ALL_QUIZ_QUESTIONS[7], // Display output (print())
  ];

  const [hasStarted, setHasStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Countdown timer logic
  useEffect(() => {
    if (hasStarted && !isSubmitted && currentIndex < activeQuestions.length && savedScore === null) {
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
    setSelectedOption(-1); // Mark as timed out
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
    if (selectedOption === currentQuestion.correctIndex) {
      setCorrectAnswersCount((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      // Completed Pre-test!
      onComplete(correctAnswersCount);
    }
  };

  // Render starter screen or score if already completed
  if (savedScore !== null) {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 font-sans text-white">
        <div className="glass-panel rounded-[32px] p-6 sm:p-8 text-center relative overflow-hidden shine-effect border border-white/10">
          <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-400">แบบทดสอบก่อนเรียนเสสิ้นแล้ว</h2>
          <p className="text-gray-300 mt-2">คุณได้ผ่านขั้นตอนการทดสอบก่อนเรียน เรียบร้อยแล้ว</p>
          
          <div className="my-6 p-4 bg-white/5 rounded-2xl border border-white/10 max-w-xs mx-auto">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">คะแนนทดสอบก่อนเรียนของคุณ</p>
            <p className="text-4xl sm:text-5xl font-black text-cyan-400 mt-1">{savedScore} / 5</p>
            <p className="text-xs text-emerald-400 mt-1.5 font-medium">✓ ปลดล็อกเนื้อหาบทเรียนแล้ว</p>
          </div>

          <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
            นักศึกษาสามารถคลิกเมนูด้านซ้ายเพื่อศึกษาบทเรียน <strong>'เนื้อหาการเรียนรู้ (Content Tabs)'</strong> หรือทำ <strong>'กิจกรรมฝึกปฏิบัติ'</strong> ได้ทันที
          </p>
        </div>
      </div>
    );
  }

  if (!hasStarted) {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 font-sans text-white">
        <div className="glass-panel rounded-[32px] p-6 sm:p-8 shadow-2xl relative overflow-hidden shine-effect border border-white/10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-600/10 border border-blue-500/20 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-5 float-effect">
              <Brain className="w-8 h-8" />
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              แบบทดสอบก่อนเรียน (Pre-test)
            </h2>
            <p className="text-sm text-gray-300 mt-2 max-w-md mx-auto">
              เพื่อประเมินระดับความรู้เดิมของนักศึกษา ก่อนเริ่มเข้าสู่หน่วยเรียนรู้ที่ 1 เรื่องการเขียนโปรแกรมภาษาไพทอนเบื้องต้น
            </p>
          </div>

          <div className="my-6 border-y border-white/10 py-5 space-y-4 text-sm max-w-md mx-auto">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <p className="text-gray-300"><span className="font-bold text-white">จำนวนคำถาม:</span> ทั้งหมด 5 ข้อ (รูปแบบตัวเลือกเดียว ก, ข, ค, ง)</p>
            </div>
            <div className="flex items-start gap-3">
              <Timer className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
              <p className="text-gray-300"><span className="font-bold text-white">ระบบจำกัดเวลา:</span> มีเวลาในการตอบเพียงข้อละ <span className="font-bold text-yellow-400">20 วินาที</span></p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-gray-300"><span className="font-bold text-white">การให้ผลย้อนกลับ:</span> ระบบจะแสดงผลเฉลยและคำอธิบายรายละเอียดให้เรียนรู้ทันทีที่ส่งข้อคำตอบ</p>
            </div>
          </div>

          <button
            onClick={() => setHasStarted(true)}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold rounded-2xl shadow-lg shadow-cyan-500/20 hover:scale-[1.01] hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2 mx-auto text-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>เริ่มทำแบบทดสอบก่อนเรียน</span>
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
      <div className="flex justify-between items-center text-xs text-gray-400 mb-2 font-semibold">
        <span className="text-cyan-400">ข้อที่ {currentIndex + 1} จาก {activeQuestions.length}</span>
        <span>ความก้าวหน้า {Math.round(progressPercent)}%</span>
      </div>
      <div className="w-full bg-white/5 h-2 rounded-full mb-6 overflow-hidden border border-white/10">
        <div 
          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      {/* Main Question Card */}
      <div className="glass-panel rounded-[32px] p-6 sm:p-8 shadow-2xl border border-white/10 relative overflow-hidden">
        {/* Timer Box */}
        {!isSubmitted && (
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 border border-white/10 text-yellow-400 text-xs font-bold font-mono">
            <Timer className={`w-4 h-4 ${timeLeft <= 5 ? 'animate-bounce text-red-400' : 'text-yellow-400'}`} />
            <span className={timeLeft <= 5 ? 'text-red-400' : ''}>{timeLeft} วินาที</span>
          </div>
        )}

        <span className="inline-block px-3 py-1 bg-white/5 text-cyan-300 text-xs font-semibold rounded-full border border-white/10 mb-4 tracking-wide">
          โจทย์คำถามภาษาไพทอน
        </span>

        <h3 className="text-lg sm:text-xl font-bold leading-snug mb-6 pr-12 text-white">
          {currentQuestion.question}
        </h3>

        {/* Options List */}
        <div className="space-y-3.5 mb-6">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctIndex;
            
            let btnClass = 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20';
            
            if (isSubmitted) {
              if (isCorrect) {
                // Correct answer is highlighted in green
                btnClass = 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200';
              } else if (isSelected) {
                // User's wrong selection highlighted in red
                btnClass = 'bg-red-500/10 border-red-500/30 text-red-200';
              } else {
                btnClass = 'opacity-40 bg-transparent border-transparent text-gray-500';
              }
            } else if (isSelected) {
              btnClass = 'bg-blue-500/10 border-blue-500/30 text-blue-200';
            }

            return (
              <button
                key={idx}
                disabled={isSubmitted}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full text-left p-4 rounded-2xl border text-sm font-semibold transition-all cursor-pointer flex items-center justify-between group ${btnClass}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-8 h-8 flex items-center justify-center rounded-xl text-xs font-bold shrink-0 transition-colors ${
                    isSubmitted && isCorrect 
                      ? 'bg-emerald-500 text-white' 
                      : isSubmitted && isSelected 
                      ? 'bg-red-500 text-white'
                      : isSelected 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-white/5 text-gray-400 group-hover:bg-white/10 group-hover:text-white border border-white/10'
                  }`}>
                    {String.fromCharCode(3555 + idx)} {/* ก, ข, ค, ง */}
                  </span>
                  <span>{option}</span>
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
            className={`w-full py-3.5 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 cursor-pointer text-sm ${
              selectedOption !== null
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/10 hover:from-blue-500 hover:to-cyan-400 hover:scale-[1.01]'
                : 'bg-white/5 border border-white/5 text-gray-500 cursor-not-allowed'
            }`}
          >
            <span>ส่งคำตอบเพื่อตรวจผล</span>
          </button>
        ) : (
          <div className="space-y-4">
            {/* Feedback & Detailed Explanation */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 text-xs leading-relaxed">
              <p className="font-bold text-cyan-400 text-xs flex items-center gap-1.5 mb-2 uppercase tracking-wider">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>คำอธิบายเฉลยคำตอบ:</span>
              </p>
              <p className="text-gray-200 font-semibold text-sm leading-relaxed">
                {selectedOption === -1 
                  ? `หมดเวลาเสียก่อน! คำตอบที่ถูกต้องคือ: ข้อ "${String.fromCharCode(3555 + currentQuestion.correctIndex)}" - ${currentQuestion.options[currentQuestion.correctIndex]}`
                  : selectedOption === currentQuestion.correctIndex 
                  ? 'ยอดเยี่ยมมาก! คุณตอบคำถามได้ถูกต้อง' 
                  : `คำตอบไม่ถูกต้อง! เฉลยคือ ข้อ "${String.fromCharCode(3555 + currentQuestion.correctIndex)}"`
                }
              </p>
              <p className="text-gray-400 mt-2.5 text-xs leading-relaxed border-t border-white/10 pt-2.5">
                {currentQuestion.explanation}
              </p>
            </div>

            <button
              onClick={handleNextQuestion}
              className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-bold rounded-2xl hover:from-cyan-400 hover:to-emerald-400 shadow-lg shadow-emerald-500/10 transition-all cursor-pointer flex items-center justify-center gap-2 group hover:scale-[1.01] text-sm"
            >
              <span>{currentIndex === activeQuestions.length - 1 ? 'เสร็จสิ้นการประเมินความรู้' : 'ทำโจทย์ข้อถัดไป'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
