<<<<<<< HEAD
﻿import React, { useEffect, useRef, memo } from 'react';
import { useHandDetection } from '../hooks/useHandDetection';
import { countFingers } from '../utils/fingerCounter';

interface Props {
    onNumberDetected?: (num: number) => void;
    onHandMoved?: (x: number, y: number) => void;
    className?: string;
}

const HAND_CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [17, 18], [18, 19], [19, 20],
    [0, 17]
];

const CameraHandDetectorComponent: React.FC<Props> = ({ 
    onNumberDetected, 
    onHandMoved, 
    className = "fixed bottom-4 right-4 w-64 h-36 border-4 border-white shadow-2xl bg-black rounded-2xl z-50" 
}) => {
=======
﻿import React, { useEffect, useRef } from 'react';
import { useHandDetection } from '../hooks/useHandDetection';

interface Props {
    onNumberDetected: (num: number) => void;
}

// Định nghĩa các cặp điểm cần nối để tạo thành khung xương bàn tay
const HAND_CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4], // Ngón cái
    [0, 5], [5, 6], [6, 7], [7, 8], // Ngón trỏ
    [5, 9], [9, 10], [10, 11], [11, 12], // Ngón giữa
    [9, 13], [13, 14], [14, 15], [15, 16], // Ngón áp út
    [13, 17], [17, 18], [18, 19], [19, 20], // Ngón út
    [0, 17] // Nối lòng bàn tay
];

const CameraHandDetector: React.FC<Props> = ({ onNumberDetected }) => {
>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { detectedNumber, isCameraReady, hands } = useHandDetection(videoRef);

<<<<<<< HEAD
    const onNumberDetectedRef = useRef(onNumberDetected);
    const onHandMovedRef = useRef(onHandMoved);

    useEffect(() => {
        onNumberDetectedRef.current = onNumberDetected;
        onHandMovedRef.current = onHandMoved;
    }, [onNumberDetected, onHandMoved]);

    // Gửi số ngón tay ra ngoài (Cho Game Toán)
    useEffect(() => {
        if (onNumberDetectedRef.current) {
            onNumberDetectedRef.current(detectedNumber);
        }
    }, [detectedNumber]);

    // Vẽ và gửi tọa độ (Cho Game Bóng & Vẽ)
=======
    useEffect(() => {
        onNumberDetected(detectedNumber);
    }, [detectedNumber, onNumberDetected]);

>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
    useEffect(() => {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        if (!canvas || !video) return;

<<<<<<< HEAD
        if (hands.length === 0) {
            const ctx = canvas.getContext('2d');
            ctx?.clearRect(0, 0, canvas.width, canvas.height);
            return;
        }

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

=======
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Thiết lập kích thước canvas
>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

<<<<<<< HEAD
        hands.forEach((landmarks) => {
            // Lấy ngón giữa (Landmark 9) làm tâm để điều khiển
            const middleFingerMCP = landmarks[9];
            
            if (onHandMovedRef.current) {
                // Lật ngược X (Mirror)
                onHandMovedRef.current(1 - middleFingerMCP.x, middleFingerMCP.y);
            }

            // Vẽ xương
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#00FF00';
            for (const [start, end] of HAND_CONNECTIONS) {
                const p1 = landmarks[start];
                const p2 = landmarks[end];
                ctx.beginPath();
                ctx.moveTo(p1.x * canvas.width, p1.y * canvas.height);
                ctx.lineTo(p2.x * canvas.width, p2.y * canvas.height);
                ctx.stroke();
            }

            ctx.fillStyle = '#FF0000';
            for (const landmark of landmarks) {
                ctx.beginPath();
                ctx.arc(landmark.x * canvas.width, landmark.y * canvas.height, 3, 0, 2 * Math.PI);
                ctx.fill();
            }
        });
    }, [hands]);

    return (
        <div className={`overflow-hidden ${className}`}>
            {!isCameraReady && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 text-white z-10">
                    <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                    <div className="text-xs font-bold">Đang tải...</div>
                </div>
            )}
            <video ref={videoRef} className="absolute w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} autoPlay playsInline muted />
            <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none" style={{ transform: "scaleX(-1)" }} />
=======
        if (hands && hands.length > 0) {
            hands.forEach((hand) => {
                // 1. Vẽ các đường nối (Xương tay) - Vẽ trước để nằm dưới các chấm
                ctx.strokeStyle = "rgba(255, 255, 255, 0.6)"; // Màu trắng mờ
                ctx.lineWidth = 3;
                ctx.lineCap = "round";

                HAND_CONNECTIONS.forEach(([startIdx, endIdx]) => {
                    const start = hand[startIdx];
                    const end = hand[endIdx];
                    if (start && end) {
                        ctx.beginPath();
                        ctx.moveTo(start.x * canvas.width, start.y * canvas.height);
                        ctx.lineTo(end.x * canvas.width, end.y * canvas.height);
                        ctx.stroke();
                    }
                });

                // 2. Vẽ các khớp (Chấm nhỏ màu xanh dương nhạt)
                ctx.fillStyle = "#00d4ff";
                hand.forEach((point) => {
                    ctx.beginPath();
                    ctx.arc(point.x * canvas.width, point.y * canvas.height, 4, 0, 2 * Math.PI);
                    ctx.fill();
                });

                // 3. Vẽ đầu ngón tay (Chấm đỏ nổi bật hơn)
                const tips = [4, 8, 12, 16, 20];
                ctx.fillStyle = "#ff4757";
                tips.forEach((idx) => {
                    const point = hand[idx];
                    ctx.beginPath();
                    ctx.arc(point.x * canvas.width, point.y * canvas.height, 6, 0, 2 * Math.PI);
                    ctx.fill();
                    // Thêm vòng tròn trắng nhỏ ở giữa cho đẹp
                    ctx.fillStyle = "white";
                    ctx.beginPath();
                    ctx.arc(point.x * canvas.width, point.y * canvas.height, 2, 0, 2 * Math.PI);
                    ctx.fill();
                    ctx.fillStyle = "#ff4757"; // Trả lại màu đỏ cho lần lặp sau
                });
            });
        }
    }, [hands]);

    // Giữ nguyên phần render video và getUserMedia từ các code trước...
    useEffect(() => {
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 } });
                if (videoRef.current) videoRef.current.srcObject = stream;
            } catch (err) { console.error(err); }
        };
        startCamera();
    }, []);

    return (
        <div style={{
            position: 'fixed', bottom: '20px', right: '20px',
            width: '240px', height: '180px', borderRadius: '15px',
            overflow: 'hidden', border: '4px solid #fff',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)', zIndex: 9999, backgroundColor: '#000'
        }}>
            <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }} />
            <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', transform: 'scaleX(-1)' }} />
            <div style={{
                position: 'absolute', bottom: '10px', left: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.9)', color: '#333',
                padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold'
            }}>
                Số ngón: {detectedNumber}
            </div>
>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
        </div>
    );
};

<<<<<<< HEAD
export default memo(CameraHandDetectorComponent);
=======
export default CameraHandDetector;
>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
