<<<<<<< HEAD
﻿import { useState, useEffect } from 'react';
import CameraHandDetector from './CameraHandDetector';
import { generateQuestion, type Question } from '../utils/questionGenerator';
import Confetti from 'react-confetti';

export default function GameBoard() {
    const [questionIndex, setQuestionIndex] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState<Question>(generateQuestion(0));
    const [detectedNumber, setDetectedNumber] = useState(0);
    const [score, setScore] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [combo, setCombo] = useState(0);
    const [showConfetti, setShowConfetti] = useState(false);
    
    // Thêm state kiểm tra kết thúc game
    const [isFinished, setIsFinished] = useState(false);
    
    const { innerWidth: width, innerHeight: height } = window;

    const playSound = (type: 'correct' | 'wrong' | 'win') => {
        // Nếu thắng lớn (win) thì cũng dùng tiếng vỗ tay (correct) cho đơn giản
        // Hoặc ông có thể thêm file win.mp3 nếu thích
        const audio = new Audio(type === 'wrong' ? '/sounds/wrong.mp3' : '/sounds/correct.mp3');
        audio.volume = 0.6;
        audio.play().catch(() => {});
    };

    const nextQuestion = () => {
        const nextIdx = questionIndex + 1;
        setQuestionIndex(nextIdx);
        setCurrentQuestion(generateQuestion(nextIdx));
        setFeedback("");
        setShowConfetti(false);
    };

    useEffect(() => {
        // Logic kiểm tra kết quả
        if (detectedNumber === currentQuestion.answer) {
            setFeedback("GIỮ NGUYÊN TAY... ⏳");
            
            const timer = setTimeout(() => {
                const bonus = combo * 5; 
                setScore(s => s + 10 + bonus);
                setCombo(c => c + 1);
                
                if (combo >= 2) setFeedback(`COMBO x${combo + 1}! SIÊU QUÁ! 🔥`);
                else setFeedback("HOAN HÔ! ĐÚNG RỒI! 🎉");
                
                playSound('correct');
                setShowConfetti(true);

                // KIỂM TRA: Nếu đã làm xong câu 20 (index = 19) thì kết thúc
                if (questionIndex >= 19) {
                    setTimeout(() => {
                        setIsFinished(true);
                        playSound('win');
                    }, 1000);
                } else {
                    // Nếu chưa xong thì chuyển câu tiếp
                    setTimeout(nextQuestion, 2000); 
                }
            }, 1000);

            return () => clearTimeout(timer);
        } else {
            if (detectedNumber > 0 && detectedNumber !== currentQuestion.answer) {
                 // Logic sai
            } else {
                if (!showConfetti) setFeedback("");
            }
        }
    }, [detectedNumber, currentQuestion, combo, showConfetti, questionIndex]); // Nhớ thêm questionIndex vào dependency

    // --- MÀN HÌNH KẾT THÚC GAME (Khi làm xong 20 câu) ---
    if (isFinished) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 relative z-50">
                {/* Bắn pháo hoa ngập trời */}
                <Confetti width={width} height={height} recycle={true} numberOfPieces={300} />
                
                <div className="bg-white/90 backdrop-blur-xl rounded-[40px] p-12 shadow-2xl border-8 border-yellow-300 text-center animate-[bounceIn_0.5s_ease-out]">
                    <h1 className="text-5xl md:text-7xl font-black text-indigo-600 mb-6 drop-shadow-md">
                        XUẤT SẮC! 🏆
                    </h1>
                    <p className="text-2xl text-slate-500 font-bold mb-8">Bé đã hoàn thành 20 câu hỏi</p>
                    
                    <div className="bg-indigo-50 rounded-3xl p-8 mb-8 border-4 border-indigo-100">
                        <p className="text-slate-400 font-bold text-lg uppercase tracking-widest mb-2">Tổng điểm</p>
                        <p className="text-8xl font-black text-indigo-600">{score}</p>
                    </div>

                    <div className="flex gap-4 justify-center">
                        <button 
                            onClick={() => window.location.reload()} 
                            className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl text-xl font-bold shadow-lg hover:scale-105 transition"
                        >
                            Chơi lại từ đầu 🔄
                        </button>
                        <button 
                            // Reload trang để về Home cho lẹ, đỡ phải truyền props onBack
                            onClick={() => window.location.reload()} 
                            className="px-8 py-4 bg-gray-500 hover:bg-gray-600 text-white rounded-2xl text-xl font-bold shadow-lg hover:scale-105 transition"
                        >
                            Về trang chủ 🏠
                        </button>
                    </div>
                </div>
=======
﻿import React, { useState, useEffect } from 'react';
import CameraHandDetector from './CameraHandDetector';
import { generateQuestion, type Question } from '../utils/questionGenerator';

const GameBoard: React.FC = () => {
    const [step, setStep] = useState(0);
    const [question, setQuestion] = useState<Question>(generateQuestion(0));
    const [currentGesture, setCurrentGesture] = useState(0);
    const [score, setScore] = useState(0);
    const [message, setMessage] = useState("Sẵn sàng chưa bé ơi? ✨");
    const [isGameOver, setIsGameOver] = useState(false);

    useEffect(() => {
        if (isGameOver) return;
        let timer: any;

        if (currentGesture === question.answer) {
            setMessage("Đúng rồi! Giữ nguyên tay nhé... ⏳");
            timer = setTimeout(() => {
                const nextStep = step + 1;
                if (nextStep < 20) {
                    setScore(s => s + 10);
                    setStep(nextStep);
                    setQuestion(generateQuestion(nextStep));
                    setMessage("Giỏi quá! Tiếp tục nào 🎉");
                } else {
                    setScore(s => s + 10);
                    setIsGameOver(true);
                }
            }, 1500);
        }
        return () => clearTimeout(timer);
    }, [currentGesture, question, step, isGameOver]);

    if (isGameOver) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-yellow-300 to-orange-400">
                <h1 className="text-7xl font-extrabold text-white drop-shadow-lg mb-4">🏆 SIÊU NHÂN!</h1>
                <p className="text-3xl text-white font-bold">Bé được {score} điểm!</p>
                <button onClick={() => window.location.reload()} className="mt-8 px-10 py-5 bg-white text-orange-500 rounded-full text-3xl font-black shadow-xl hover:scale-110 transition">CHƠI LẠI</button>
>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
            </div>
        );
    }

<<<<<<< HEAD
    // --- MÀN HÌNH CHƠI GAME (Giữ nguyên giao diện đẹp nãy giờ) ---
    return (
        <div className="relative w-full h-full flex items-center justify-center p-4">
            
            {showConfetti && <Confetti width={width} height={height} recycle={false} numberOfPieces={200} />}

            <div className="w-full max-w-2xl bg-white/90 backdrop-blur-md rounded-[40px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-8 border-indigo-200 transition-all hover:scale-[1.02] z-10">
                
                <div className="flex justify-between items-center mb-6">
                    <div className="bg-indigo-100 px-4 py-2 rounded-full text-indigo-700 font-black text-xl">
                        CÂU {questionIndex + 1} / 20
                    </div>
                    <div className="flex flex-col items-end">
                        <span className="text-slate-500 font-bold text-sm">ĐIỂM SỐ</span>
                        <span className="text-5xl font-black text-indigo-600">{score}</span>
                    </div>
                </div>

                {/* Thanh progress bar chạy đúng 20 câu */}
                <div className="w-full bg-gray-200 rounded-full h-4 mb-10">
                    <div 
                        className="bg-gradient-to-r from-blue-400 to-indigo-600 h-4 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${((questionIndex + 1) / 20) * 100}%` }}
                    ></div>
                </div>

                <div className="flex flex-col items-center justify-center relative py-8">
                    {combo > 1 && (
                        <div className="absolute -top-4 text-orange-500 font-black text-4xl animate-bounce">
                            🔥 COMBO x{combo}
                        </div>
                    )}

                    <div className="flex items-center gap-6 text-7xl md:text-9xl font-black text-slate-800 drop-shadow-sm mb-6">
                        <span className="bg-white px-8 py-6 rounded-3xl border-4 border-slate-100 shadow-inner">
                            {currentQuestion.num1}
                        </span>
                        <span className="text-indigo-500">{currentQuestion.operator}</span>
                        <span className="bg-white px-8 py-6 rounded-3xl border-4 border-slate-100 shadow-inner">
                            {currentQuestion.num2}
                        </span>
                    </div>
                    
                    <div className="text-6xl text-slate-400 font-black">= ?</div>
                </div>

                <div className={`text-center p-6 rounded-2xl mt-8 transition-all duration-300 ${
                    showConfetti ? "bg-green-100 text-green-700 scale-105" : "bg-slate-100 text-slate-600"
                }`}>
                    <div className="text-2xl md:text-3xl font-black">
                        {feedback || "Giơ ngón tay để trả lời bé nhé! 🖐️"}
=======
    return (
        <div className="relative w-full h-full bg-[#e0f2fe] overflow-hidden flex flex-col items-center">
            {/* Thanh thông tin phía trên */}
            <div className="w-full max-w-4xl mt-8 flex justify-between items-center px-10 py-4 bg-white rounded-3xl shadow-lg z-10">
                <div className="text-2xl font-black text-blue-500">CÂU: {step + 1}/20</div>
                <div className="px-6 py-2 bg-yellow-400 text-white rounded-2xl text-xl font-bold">LEVEL: {question.level}</div>
                <div className="text-2xl font-black text-green-500">ĐIỂM: {score}</div>
            </div>

            {/* Vùng hiển thị câu hỏi chính */}
            <div className="flex-1 flex flex-col items-center justify-center -mt-20">
                <div className="relative bg-white p-16 rounded-[60px] shadow-[0_20px_0_0_#cbd5e1] border-8 border-white inline-block text-center">
                    <div className="text-[160px] leading-none font-black text-slate-800 tracking-tighter mb-8">
                        {question.num1} {question.operator} {question.num2} = ?
                    </div>
                    <div className={`text-3xl font-bold py-4 px-10 rounded-full inline-block transition-all duration-300 ${message.includes("Đúng") ? "bg-green-400 text-white animate-bounce" : "bg-blue-100 text-blue-500"
                        }`}>
                        {message}
>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
                    </div>
                </div>
            </div>

<<<<<<< HEAD
            <CameraHandDetector 
                onNumberDetected={setDetectedNumber}
                className="fixed bottom-4 right-4 w-64 h-36 border-4 border-white shadow-2xl bg-black rounded-2xl z-50 hover:scale-110 transition-transform cursor-pointer"
            />
        </div>
    );
}
=======
            {/* Nhận diện camera góc phải */}
            <div className="absolute bottom-10 right-10 scale-125 origin-bottom-right">
                <CameraHandDetector onNumberDetected={setCurrentGesture} />
            </div>

            {/* Hiển thị số bé đang giơ to đùng ở góc trái để bé tự chỉnh */}
            <div className="absolute bottom-10 left-10 bg-white p-6 rounded-3xl shadow-xl flex flex-col items-center">
                <span className="text-gray-400 font-bold uppercase text-sm">Bé đang giơ</span>
                <span className="text-7xl font-black text-blue-600">{currentGesture}</span>
            </div>
        </div>
    );
};

export default GameBoard;
>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
