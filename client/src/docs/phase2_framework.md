# Giai đoạn 2: Khung HITS

Trong giai đoạn này, chúng ta sẽ xây dựng Khung HITS bằng cách tích hợp các phương pháp giao dịch đã nghiên cứu ở Giai đoạn 1 thành một hệ thống giao dịch mạch lạc và hiệu quả.

## 1. Hệ thống Điểm tín hiệu (Signal Score System)

Hệ thống Signal Score là cốt lõi của HITS, nơi các tín hiệu từ năm phương pháp giao dịch được tổng hợp và đánh giá để đưa ra một điểm số duy nhất, phản ánh sức mạnh của tín hiệu giao dịch.

*   **Công thức Signal Score:** `(Dow × 1.5) + (Wyckoff × 2) + (Elliott × 1) + (Gann × 1.5) + (Merrill × 1.5)`
    *   **Giải thích:** Các trọng số được gán dựa trên mức độ quan trọng và độ tin cậy của từng phương pháp trong việc xác định tín hiệu.
*   **Cấp độ Tín hiệu:**
    *   **Score > 6:** Tín hiệu Mạnh (Cấp 3) - Xác suất thành công cao, có thể xem xét vào lệnh với kích thước vị thế lớn hơn.
    *   **Score 4-6:** Tín hiệu Trung bình (Cấp 2) - Xác suất thành công khá, cần thêm xác nhận hoặc vào lệnh với kích thước vị thế vừa phải.
    *   **Score < 4:** Tín hiệu Yếu (Cấp 1) - Xác suất thành công thấp, nên tránh hoặc chỉ xem xét vào lệnh với kích thước vị thế nhỏ.

## 2. Quản lý Rủi ro (Risk Management)

Quản lý rủi ro là yếu tố then chốt để bảo vệ vốn và đảm bảo sự bền vững trong giao dịch. HITS áp dụng các nguyên tắc quản lý rủi ro chặt chẽ.

*   **Kích thước Vị thế (Position Sizing):**
    *   Công thức: `Position = Account Risk / Stop Loss Distance`
    *   Ví dụ: Nếu rủi ro tài khoản là 1% và khoảng cách cắt lỗ là 50 pip, kích thước vị thế sẽ được tính toán để đảm bảo chỉ mất 1% tài khoản nếu chạm cắt lỗ.
*   **Tỷ lệ Rủi ro-Lợi nhuận (Risk-Reward Ratio):**
    *   Tối thiểu 1:2 (Lợi nhuận tiềm năng ít nhất gấp đôi rủi ro).
*   **Quản lý Danh mục:**
    *   Tối đa 3-5 giao dịch mở cùng lúc.
    *   Rủi ro tối đa 20% tài khoản trên mỗi giao dịch.
    *   Rủi ro tối đa 50% tài khoản cho các giao dịch cùng chiều.
*   **Mức giảm tối đa (Max Drawdown):** Giới hạn 20% tài khoản.
*   **Cắt lỗ (Stop Loss):** Luôn được xác định trước khi vào lệnh.

## 3. Chiến lược Vào & Thoát lệnh (Entry & Exit Strategy)

### Chiến lược Điểm Vào

*   **Aggressive Entry (Cấp 3):** Vào ngay khi tín hiệu Signal Score đạt Cấp 3.
*   **Conservative Entry (Cấp 2):** Chờ thêm xác nhận từ hành động giá (ví dụ: breakout, nến xác nhận) sau khi có tín hiệu Cấp 2.
*   **Scaled Entry (Tất cả):** Chia kích thước vị thế thành 3-4 phần và vào lệnh từng phần để tối ưu hóa giá vào.

### Chiến lược Điểm Thoát

*   **Chốt lời (Take Profit):** Dựa trên mục tiêu giá từ Sóng Elliott hoặc các mức kháng cự/hỗ trợ quan trọng.
    *   TP1: 50% mục tiêu
    *   TP2: 100% mục tiêu
    *   TP3: 150% mục tiêu
*   **Cắt lỗ (Stop Loss):** Đặt tại mức hỗ trợ/kháng cự gần nhất hoặc khi có tín hiệu đảo chiều từ phân tích Merrill.

## 4. Quy trình Giao dịch 10 Bước

Một quy trình giao dịch rõ ràng giúp đảm bảo tính nhất quán và kỷ luật.

1.  **Phân tích Xu hướng Chính:** Sử dụng Lý thuyết Dow để xác định xu hướng dài hạn.
2.  **Xác định Giai đoạn Thị trường:** Áp dụng Phương pháp Wyckoff để nhận diện tích lũy/phân phối.
3.  **Xác định Vị trí Sóng:** Phân tích Sóng Elliott để hiểu cấu trúc thị trường hiện tại.
4.  **Xác định Thời gian Đảo chiều:** Sử dụng Lý thuyết Gann để dự đoán các điểm đảo chiều tiềm năng.
5.  **Xác định Mô hình Đảo chiều:** Áp dụng Phân tích Merrill để tìm kiếm các mô hình M/W.
6.  **Tính Điểm Tín hiệu:** Tổng hợp các tín hiệu để tính Signal Score.
7.  **Xác định Điểm Vào/Thoát:** Dựa trên Signal Score và các chiến lược đã định.
8.  **Thực hiện Giao dịch:** Vào lệnh theo kế hoạch.
9.  **Quản lý Giao dịch:** Theo dõi, điều chỉnh cắt lỗ/chốt lời khi cần thiết.
10. **Ghi chép & Phân tích:** Đánh giá kết quả, rút kinh nghiệm cho các giao dịch sau.
