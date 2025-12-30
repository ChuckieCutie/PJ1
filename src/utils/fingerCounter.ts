import { type NormalizedLandmark } from "@mediapipe/tasks-vision";

<<<<<<< HEAD
export const countFingers = (landmarks: NormalizedLandmark[]): number => {
    // Điểm số 0 là cổ tay (Wrist)
    const wrist = landmarks[0];

    // Hàm phụ: Tính khoảng cách giữa 2 điểm
    const getDistance = (p1: NormalizedLandmark, p2: NormalizedLandmark) => {
        return Math.hypot(p1.x - p2.x, p1.y - p2.y);
    };

    // Hàm kiểm tra ngón tay có duỗi không (Dựa trên khoảng cách tới cổ tay)
    // tipIdx: Đầu ngón tay, pipIdx: Khớp giữa ngón
    const isFingerUp = (tipIdx: number, pipIdx: number) => {
        const tipDist = getDistance(landmarks[tipIdx], wrist);
        const pipDist = getDistance(landmarks[pipIdx], wrist);
        // Nếu đầu ngón xa cổ tay hơn khớp giữa => Đang duỗi
        return tipDist > pipDist;
    };

    let count = 0;

    // 1. Kiểm tra 4 ngón dài (Trỏ, Giữa, Nhẫn, Út)
    // Index(8) vs PIP(6)
    if (isFingerUp(8, 6)) count++;
    // Middle(12) vs PIP(10)
    if (isFingerUp(12, 10)) count++;
    // Ring(16) vs PIP(14)
    if (isFingerUp(16, 14)) count++;
    // Pinky(20) vs PIP(18)
    if (isFingerUp(20, 18)) count++;

    // 2. Xử lý ngón cái (Thumb) - Logic riêng
    // Ngón cái không dùng khoảng cách tới cổ tay được vì cấu tạo nó khác.
    // Cách chuẩn: So sánh khoảng cách tới khớp của ngón Út (điểm 17).
    // Nếu ngón cái duỗi ra, đầu nó (4) sẽ xa điểm 17 hơn là khớp (3).
    const thumbTip = landmarks[4];
    const thumbIP = landmarks[3];
    const pinkyMCP = landmarks[17];

    if (getDistance(thumbTip, pinkyMCP) > getDistance(thumbIP, pinkyMCP)) {
        count++;
    }

=======
// Logic đếm ngón tay dựa trên 21 điểm landmarks
export const countFingers = (landmarks: NormalizedLandmark[]): number => {
    let count = 0;

    // Landmarks indices (Theo tài liệu MediaPipe)
    // Thumb: 4, Index: 8, Middle: 12, Ring: 16, Pinky: 20
    // Các khớp để so sánh:
    // Thumb: 4 vs 3 (hoặc 2)
    // Others: Tip (8,12,16,20) vs PIP (6,10,14,18)

    // 1. Xử lý ngón cái (Thumb) - Logic này phụ thuộc tay trái/phải, 
    // nhưng để đơn giản cho MVP, ta so sánh offset X.
    // Nếu điểm đầu ngón cái (4) xa điểm giữa lòng bàn tay (9) hơn khớp (3)
    if (Math.abs(landmarks[4].x - landmarks[9].x) > Math.abs(landmarks[3].x - landmarks[9].x)) {
        count++;
    }

    // 2. Xử lý 4 ngón còn lại (So sánh trục Y - Cao độ)
    // Lưu ý: Trong Canvas, Y=0 là đỉnh, Y=1 là đáy. Nên giơ lên nghĩa là Y nhỏ hơn.
    const tips = [8, 12, 16, 20];
    const pips = [6, 10, 14, 18];

    tips.forEach((tipIdx, i) => {
        if (landmarks[tipIdx].y < landmarks[pips[i]].y) {
            count++;
        }
    });

>>>>>>> e20d76a7095ec5768d103affda4b8be0a16ad69d
    return count;
};