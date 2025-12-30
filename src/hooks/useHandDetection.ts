import { useEffect, useRef, useState } from 'react';
<<<<<<< HEAD
import { FilesetResolver, HandLandmarker, type NormalizedLandmark } from "@mediapipe/tasks-vision";
import { countFingers } from '../utils/fingerCounter';

export const useHandDetection = (videoRef: React.RefObject<HTMLVideoElement | null>) => {
    const [detectedNumber, setDetectedNumber] = useState<number>(0);
    const [isCameraReady, setIsCameraReady] = useState(false);
    const [hands, setHands] = useState<NormalizedLandmark[][]>([]);

    const prevDetectedNumber = useRef<number>(-1);
    const handLandmarkerRef = useRef<HandLandmarker | null>(null);

    useEffect(() => {
        let isMounted = true;
        let stream: MediaStream | null = null;
        let animationFrameId: number;

        const initSystem = async () => {
            try {
                console.log("🚀 Bắt đầu khởi động AI và Camera...");

                // 1. Khởi tạo AI trước
                const vision = await FilesetResolver.forVisionTasks(
                    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
                );

                if (!isMounted) return;

                handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
                        delegate: "GPU"
                    },
                    runningMode: "VIDEO",
                    numHands: 2,
                    minHandDetectionConfidence: 0.5,
                    minHandPresenceConfidence: 0.5,
                    minTrackingConfidence: 0.5
                });
                console.log("✅ AI đã sẵn sàng!");

                // 2. Mở Camera
                stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: 1280,
                        height: 720,
                        facingMode: "user"
                    }
                });
                console.log("✅ Camera đã mở!");

                if (!isMounted) {
                    // Nếu component đã bị hủy trong lúc chờ, tắt cam ngay
                    stream.getTracks().forEach(t => t.stop());
                    return;
                }

                // 3. Gắn stream vào thẻ video
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    
                    // Lắng nghe sự kiện "có dữ liệu" để tắt Loading
                    videoRef.current.onloadedmetadata = () => {
                        console.log("🎥 Video bắt đầu chạy!");
                        videoRef.current?.play();
                        setIsCameraReady(true); // <--- QUAN TRỌNG: Dòng này tắt màn hình Loading
                    };
                }

                // 4. Bắt đầu vòng lặp nhận diện
                const detect = () => {
                    if (videoRef.current && videoRef.current.readyState >= 2 && handLandmarkerRef.current) {
                        const results = handLandmarkerRef.current.detectForVideo(
                            videoRef.current,
                            performance.now()
                        );

                        if (results.landmarks && results.landmarks.length > 0) {
                            let totalFingers = 0;
                            for (const handLandmarks of results.landmarks) {
                                totalFingers += countFingers(handLandmarks);
                            }

                            if (totalFingers !== prevDetectedNumber.current) {
                                setDetectedNumber(totalFingers);
                                prevDetectedNumber.current = totalFingers;
                            }
                            setHands(results.landmarks);
                        } else {
                            if (prevDetectedNumber.current !== 0) {
                                setDetectedNumber(0);
                                prevDetectedNumber.current = 0;
                            }
                            setHands([]);
                        }
                    }
                    animationFrameId = requestAnimationFrame(detect);
                };
                detect();

            } catch (error) {
                console.error("❌ Lỗi khởi động:", error);
                alert("Không mở được Camera! Bạn hãy kiểm tra quyền truy cập hoặc thử trình duyệt khác nhé.");
            }
        };

        initSystem();

        // Cleanup: Chạy khi component bị hủy (chuyển trang)
        return () => {
            isMounted = false;
            cancelAnimationFrame(animationFrameId);
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            // Dọn dẹp AI
            handLandmarkerRef.current?.close();
        };
    }, [videoRef]); // Dependency
=======
import { FilesetResolver, HandLandmarker, type HandLandmarkerResult, type NormalizedLandmark } from "@mediapipe/tasks-vision";
import { countFingers } from '../utils/fingerCounter';

export const useHandDetection = (videoRef: React.RefObject<HTMLVideoElement>) => {
    const [detectedNumber, setDetectedNumber] = useState<number>(0);
    const [isCameraReady, setIsCameraReady] = useState(false);

    // Sửa thành mảng 2 chiều: Chứa danh sách các bàn tay (mỗi bàn tay là 1 mảng điểm)
    const [hands, setHands] = useState<NormalizedLandmark[][]>([]);

    const handLandmarkerRef = useRef<HandLandmarker | null>(null);

    useEffect(() => {
        const initAI = async () => {
            const vision = await FilesetResolver.forVisionTasks(
                "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
            );

            handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
                    delegate: "GPU"
                },
                runningMode: "VIDEO",
                numHands: 2, // QUAN TRỌNG: Sửa lại thành 2 tay
                minHandDetectionConfidence: 0.5,
                minHandPresenceConfidence: 0.5,
                minTrackingConfidence: 0.5
            });

            setIsCameraReady(true);
        };

        initAI();
    }, []);

    useEffect(() => {
        if (!isCameraReady || !videoRef.current) return;

        let animationFrameId: number;
        const videoElement = videoRef.current;

        const detect = () => {
            if (videoElement.readyState >= 2) {
                const results: HandLandmarkerResult = handLandmarkerRef.current!.detectForVideo(
                    videoElement,
                    performance.now()
                );

                // Logic xử lý nhiều tay
                if (results.landmarks && results.landmarks.length > 0) {
                    let totalFingers = 0;

                    // Duyệt qua từng bàn tay AI nhìn thấy
                    for (const handLandmarks of results.landmarks) {
                        totalFingers += countFingers(handLandmarks);
                    }

                    setDetectedNumber(totalFingers);
                    setHands(results.landmarks); // Lưu lại dữ liệu cả 2 tay để vẽ
                } else {
                    setDetectedNumber(0);
                    setHands([]);
                }
            }
            animationFrameId = requestAnimationFrame(detect);
        };

        detect();
        return () => cancelAnimationFrame(animationFrameId);
    }, [isCameraReady]);
>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d

    return { detectedNumber, isCameraReady, hands };
};