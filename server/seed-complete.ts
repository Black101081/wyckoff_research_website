import { getDb } from "./db";
import { contentPages } from "../drizzle/schema";

const contentData = [
  // Home & Main Pages
  {
    slug: "home",
    title: "Trang chủ",
    description: "Trang chủ của Nghiên cứu Toàn diện về Phương pháp Giao dịch & HITS Framework",
    content: `# Nghiên cứu Toàn diện về Phương pháp Giao dịch & HITS Framework

Chào mừng đến với dự án nghiên cứu toàn diện về 5 phương pháp giao dịch hàng đầu và phát triển HITS (Hệ thống Giao dịch Tích hợp Hài hòa).

## 3 Mục chính của Dự án

### 📚 Tài liệu (Documentation)
Cơ sở kiến thức toàn diện với tổ chức khoa học. Tìm hiểu chi tiết về 5 phương pháp giao dịch, framework lý thuyết, phân tích thị trường, và kiến thức cần thiết.

### ✅ Công việc (Tasks)
Quản lý dự án và theo dõi tiến độ. Danh sách công việc, checklist, và tiến độ của dự án nghiên cứu HITS Framework.

### 🎯 HITS (Sản phẩm)
Hệ thống Giao dịch Tích hợp Hài hòa - sản phẩm cuối cùng với Signal Score System, Máy tính Tương tác, và Kết quả Backtesting.`,
    category: "Home",
    order: 1,
    published: true,
  },

  // Phase 1: Trading Methods
  {
    slug: "phase1-wyckoff",
    title: "Phương pháp Wyckoff - Phân tích Khối lượng & Chu kỳ Tích lũy",
    description: "Nghiên cứu chi tiết về phương pháp Wyckoff",
    content: `# Phương pháp Wyckoff

## Khái niệm cơ bản

- **Smart Money:** Các nhà giao dịch lớn (ngân hàng, quỹ) điều khiển thị trường
- **Khối lượng:** Là chìa khóa để xác định ý định của Smart Money
- **3 Quy luật:** Supply & Demand, Effort & Result, Cause & Effect

## 3 Quy luật Wyckoff

### 1. Supply & Demand
Giá tăng khi Demand > Supply, giá giảm khi Supply > Demand
- Ví dụ: Khi khối lượng mua tăng và giá tăng → Demand mạnh
- Ví dụ: Khi khối lượng bán tăng và giá giảm → Supply mạnh

### 2. Effort & Result
Khối lượng (Effort) và biến động giá (Result) phải tương ứng
- Ví dụ: Khối lượng cao + Giá tăng mạnh → Xu hướng mạnh
- Ví dụ: Khối lượng cao + Giá không thay đổi → Sắp đảo chiều

### 3. Cause & Effect
Chu kỳ tích lũy (Cause) dẫn đến xu hướng tăng (Effect)
- Ví dụ: Sau giai đoạn tích lũy → Giá tăng mạnh (Markup)

## Chu kỳ Wyckoff - 4 Giai đoạn

| Giai đoạn | Đặc điểm | Khối lượng | Giá | Hành động |
|-----------|----------|-----------|-----|----------|
| **Tích lũy (AC)** | Smart Money mua, giá thấp | Tăng dần | Ngang | Chờ Spring |
| **Markup (MU)** | Giá tăng mạnh, xu hướng tăng | Cao | Tăng | Mua & Giữ |
| **Phân phối (DS)** | Smart Money bán, giá cao | Tăng dần | Ngang | Chuẩn bị bán |
| **Markdown (MD)** | Giá giảm mạnh, xu hướng giảm | Cao | Giảm | Bán hoặc Chờ AC |

## Sơ đồ Tích lũy - 5 Giai đoạn chi tiết

1. **Preliminary Support (PS):** Smart Money bắt đầu mua, giá chạm đáy
2. **Accumulation (AC):** Tích lũy, giá ngang, khối lượng cao
3. **Re-accumulation (RA):** Tích lũy lại, giá ngang, khối lượng cao
4. **Spring:** Giả vỡ xuống để loại bỏ Stop Loss
5. **Upthrust:** Giả vỡ lên để loại bỏ Limit Orders

## Công cụ & Chỉ báo Wyckoff

- Point & Figure Charts: Biểu đồ chỉ theo giá, bỏ qua thời gian
- Volume Analysis: Phân tích khối lượng giao dịch
- Accumulation/Distribution Indicator: Chỉ báo tích lũy/phân phối
- Wyckoff Wave Chart: Biểu đồ sóng Wyckoff

## Ứng dụng Trading Thực tế

- Xác định điểm vào tốt: Vào sau Spring, trước Upthrust
- Quản lý rủi ro: Stop Loss ở dáy của AC hoặc Spring
- Xác định mục tiêu giá: Chiều cao AC × 2 = Mục tiêu`,
    category: "Phase1",
    order: 5,
    published: true,
  },

  {
    slug: "phase1-dow",
    title: "Lý thuyết Dow - Xu hướng, Đỉnh, Đáy & Xác nhận",
    description: "Nghiên cứu chi tiết về Lý thuyết Dow",
    content: `# Lý thuyết Dow

## 6 Nguyên tắc Dow Theory

### 1. Thị trường có 3 xu hướng

- **Primary Trend (Chính):** Kéo dài 1 năm trở lên
- **Secondary Trend (Phụ):** Kéo dài 3 tuần - 3 tháng (hiệu chỉnh của Primary)
- **Minor Trend (Nhỏ):** Kéo dài dưới 3 tuần (dao động nhỏ)

### 2. Giá di chuyển theo sóng, mỗi sóng có 3 phần

- **Lên:** Giá tăng từ đáy cũ lên đỉnh mới cao hơn
- **Ngang:** Giá dao động trong khoảng hẹp
- **Xuống:** Giá giảm từ đỉnh cũ xuống đáy mới thấp hơn

### 3. Khối lượng xác nhận xu hướng

- Xu hướng tăng: Khối lượng cao khi giá tăng, thấp khi giá giảm
- Xu hướng giảm: Khối lượng cao khi giá giảm, thấp khi giá tăng

### 4. Đỉnh và Đáy

- **Uptrend:** Mỗi đỉnh cao hơn đỉnh trước, mỗi đáy cao hơn đáy trước
- **Downtrend:** Mỗi đỉnh thấp hơn đỉnh trước, mỗi đáy thấp hơn đáy trước

### 5. Xác nhận từ các chỉ số khác

- Xu hướng tăng của giá phải được xác nhận bởi khối lượng
- Nếu giá tăng nhưng khối lượng giảm → Cảnh báo đảo chiều

### 6. Xu hướng kéo dài cho đến khi có tín hiệu đảo chiều

- Uptrend kết thúc khi: Đỉnh mới không cao hơn đỉnh cũ, đáy mới thấp hơn đáy cũ
- Downtrend kết thúc khi: Đáy mới không thấp hơn đáy cũ, đỉnh mới cao hơn đỉnh cũ

## Ứng dụng Trading

- Xác định xu hướng chính: Nhìn vào Primary Trend
- Điểm vào: Khi Secondary Trend quay lên trong Primary Uptrend
- Điểm thoát: Khi Primary Trend đảo chiều (đáy mới thấp hơn đáy cũ)`,
    category: "Phase1",
    order: 6,
    published: true,
  },

  {
    slug: "phase1-gann",
    title: "Lý thuyết Gann - Góc, Chu kỳ & Tỷ lệ Toán học",
    description: "Nghiên cứu chi tiết về Lý thuyết Gann",
    content: `# Lý thuyết Gann

## Khái niệm cơ bản

Lý thuyết Gann dựa trên 3 yếu tố chính:
- **Giá (Price):** Mức giá hiện tại
- **Thời gian (Time):** Chu kỳ thời gian
- **Không gian (Space):** Khoảng cách giá

## Góc Gann (Gann Angles)

Các góc quan trọng:
- **1×1:** 45 độ - Cân bằng giữa giá và thời gian (1 đơn vị giá = 1 đơn vị thời gian)
- **2×1:** Giá tăng 2 đơn vị cho mỗi 1 đơn vị thời gian (xu hướng mạnh)
- **1×2:** Giá tăng 1 đơn vị cho mỗi 2 đơn vị thời gian (xu hướng yếu)

## Chu kỳ Gann (Gann Cycles)

Gann tin rằng thị trường di chuyển theo chu kỳ:
- **Chu kỳ 4 giờ:** Chu kỳ ngắn nhất
- **Chu kỳ 1 ngày:** Chu kỳ hàng ngày
- **Chu kỳ 1 tuần:** Chu kỳ hàng tuần
- **Chu kỳ 1 tháng:** Chu kỳ hàng tháng
- **Chu kỳ 1 năm:** Chu kỳ hàng năm

## Square of Nine (Hình vuông 9)

Công cụ dự báo giá dựa trên các tỷ lệ:
- Mục tiêu giá = Giá hiện tại × 1.618 (Fibonacci)
- Mục tiêu giá = Giá hiện tại × 2.618

## Ứng dụng Trading

- Xác định mục tiêu giá: Sử dụng góc Gann
- Xác định thời gian đảo chiều: Dựa trên chu kỳ Gann
- Xác định hỗ trợ/kháng cự: Sử dụng Square of Nine`,
    category: "Phase1",
    order: 7,
    published: true,
  },

  {
    slug: "phase1-elliott",
    title: "Lý thuyết Elliott Wave - Sóng & Tỷ lệ Fibonacci",
    description: "Nghiên cứu chi tiết về Lý thuyết Elliott Wave",
    content: `# Lý thuyết Elliott Wave

## Khái niệm cơ bản

Elliott Wave dựa trên ý tưởng rằng giá di chuyển theo mô hình sóng lặp lại.

## Mô hình 5 Sóng (Impulse Wave)

Xu hướng tăng gồm 5 sóng:
- **Sóng 1:** Sóng tăng đầu tiên
- **Sóng 2:** Hiệu chỉnh xuống (không vượt dưới đáy sóng 1)
- **Sóng 3:** Sóng tăng mạnh nhất (thường là sóng dài nhất)
- **Sóng 4:** Hiệu chỉnh xuống (không vượt dưới đỉnh sóng 1)
- **Sóng 5:** Sóng tăng cuối cùng

## Mô hình 3 Sóng (Corrective Wave)

Sau 5 sóng tăng, có 3 sóng hiệu chỉnh:
- **Sóng A:** Sóng giảm đầu tiên
- **Sóng B:** Sóng tăng hiệu chỉnh
- **Sóng C:** Sóng giảm cuối cùng

## Tỷ lệ Fibonacci

Các tỷ lệ quan trọng:
- **0.618:** Hiệu chỉnh 61.8% (Fibonacci)
- **0.5:** Hiệu chỉnh 50%
- **0.382:** Hiệu chỉnh 38.2%

Mục tiêu giá:
- Sóng 3 = Sóng 1 × 1.618
- Sóng 5 = Sóng 1 × 1.618 hoặc Sóng 3 × 0.618

## Ứng dụng Trading

- Xác định vị trí sóng hiện tại
- Dự báo mục tiêu giá dựa trên tỷ lệ Fibonacci
- Xác định điểm vào/thoát dựa trên hoàn thành sóng`,
    category: "Phase1",
    order: 8,
    published: true,
  },

  {
    slug: "phase1-merrill",
    title: "Phân tích Merrill - Mô hình M & W",
    description: "Nghiên cứu chi tiết về Phân tích Merrill",
    content: `# Phân tích Merrill

## Khái niệm cơ bản

Arthur Merrill phát triển các mô hình M và W để nhận dạng xu hướng và điểm đảo chiều.

## Mô hình M (Đỉnh kép)

Mô hình M cho thấy sự đảo chiều từ xu hướng tăng sang xu hướng giảm:
- Đỉnh thứ nhất
- Hiệu chỉnh xuống
- Đỉnh thứ hai (thấp hơn hoặc bằng đỉnh thứ nhất)
- Vỡ xuống dưới đáy hiệu chỉnh → Tín hiệu bán

## Mô hình W (Đáy kép)

Mô hình W cho thấy sự đảo chiều từ xu hướng giảm sang xu hướng tăng:
- Đáy thứ nhất
- Hiệu chỉnh lên
- Đáy thứ hai (thấp hơn hoặc bằng đáy thứ nhất)
- Vỡ lên trên đỉnh hiệu chỉnh → Tín hiệu mua

## Các biến thể khác

- **Mô hình Triple M:** 3 đỉnh, tín hiệu bán mạnh hơn
- **Mô hình Triple W:** 3 đáy, tín hiệu mua mạnh hơn
- **Mô hình Head & Shoulders:** Đỉnh giữa cao hơn 2 đỉnh bên cạnh

## Ứng dụng Trading

- Xác định điểm đảo chiều: Khi mô hình M hoặc W hoàn thành
- Xác định mục tiêu giá: Chiều cao mô hình × 1 = Mục tiêu
- Quản lý rủi ro: Stop Loss ở đỉnh/đáy của mô hình`,
    category: "Phase1",
    order: 9,
    published: true,
  },

  // Phase 2: Framework
  {
    slug: "phase2-framework-overview",
    title: "Phase 2: Framework Lý thuyết Tích hợp HITS",
    description: "Kết hợp 5 phương pháp thành một hệ thống thống nhất",
    content: `# HITS Framework - Hệ thống Giao dịch Tích hợp Hài hòa

## Giới thiệu

HITS Framework là sự kết hợp khoa học của 5 phương pháp giao dịch hàng đầu để tạo ra một hệ thống giao dịch mạnh mẽ và hiệu quả.

## Signal Score System

Hệ thống tính điểm tín hiệu từ 0-10 dựa trên các tín hiệu từ 5 phương pháp:

| Phương pháp | Tín hiệu Mua | Tín hiệu Bán | Điểm tối đa |
|------------|-------------|-------------|-----------|
| Wyckoff | Spring + AC | Upthrust + DS | 2 |
| Dow | Đáy cao hơn | Đỉnh thấp hơn | 2 |
| Elliott | Sóng 1, 3, 5 | Sóng A, C | 2 |
| Gann | Góc 1×1 lên | Góc 1×1 xuống | 2 |
| Merrill | Mô hình W | Mô hình M | 2 |

**Tính Signal Score:**
- Cộng tất cả điểm từ 5 phương pháp
- Chia cho 10 để có điểm từ 0-1
- Nhân với 100 để có điểm từ 0-100

## Mức tín hiệu

- **Level 1 (0-30):** Tín hiệu yếu, không giao dịch
- **Level 2 (30-70):** Tín hiệu trung bình, giao dịch cẩn thận
- **Level 3 (70-100):** Tín hiệu mạnh, giao dịch tự tin

## Quản lý Rủi ro

### Position Sizing
Kích thước vị thế = (Tài khoản × % Rủi ro) / (Giá vào - Stop Loss)

### Stop Loss
- Wyckoff: Dáy của AC hoặc Spring
- Dow: Đáy/Đỉnh trước đó
- Elliott: Đáy của sóng 2
- Gann: Hỗ trợ/Kháng cự gần nhất
- Merrill: Đáy/Đỉnh của mô hình

### Take Profit
- Mục tiêu 1: Giá vào + (Stop Loss × 1)
- Mục tiêu 2: Giá vào + (Stop Loss × 2)
- Mục tiêu 3: Giá vào + (Stop Loss × 3)

## Chiến lược Vào/Thoát

### Chiến lược Aggressive (Tấn công)
- Vào khi Signal Score > 70
- Thoát khi Signal Score < 30 hoặc đạt Take Profit

### Chiến lược Conservative (Bảo thủ)
- Vào khi Signal Score > 80
- Thoát khi Signal Score < 40 hoặc đạt Take Profit

### Chiến lược Scaled (Từng bước)
- Vào 1/3 vị thế khi Signal Score > 60
- Vào 1/3 vị thế khi Signal Score > 70
- Vào 1/3 vị thế khi Signal Score > 80`,
    category: "Phase2",
    order: 10,
    published: true,
  },

  // Phase 3: Market Analysis
  {
    slug: "phase3-market-analysis",
    title: "Phase 3: Phân tích Thị trường cho HITS",
    description: "Phân tích 4 loại thị trường khác nhau",
    content: `# Phân tích Thị trường cho HITS Framework

## Crypto (Bitcoin/Ethereum)

### Đặc điểm
- **Volatility:** Cao (50-200% mỗi năm)
- **Liquidity:** Rất cao (24/7 giao dịch)
- **Trending:** Rất mạnh (xu hướng rõ ràng)
- **Suitability Score:** 9.5/10

### Ưu điểm
- Xu hướng rõ ràng, dễ nhận dạng
- Khối lượng giao dịch cao
- Phù hợp với tất cả 5 phương pháp

### Nhược điểm
- Biến động lớn, rủi ro cao
- Cần quản lý vị thế cẩn thận

## Forex (EUR/USD)

### Đặc điểm
- **Volatility:** Trung bình (10-20% mỗi năm)
- **Liquidity:** Rất cao (thị trường lớn nhất)
- **Trending:** Mạnh (xu hướng rõ ràng)
- **Suitability Score:** 8.5/10

### Ưu điểm
- Thanh khoản cao, dễ vào/thoát
- Biến động vừa phải
- Phù hợp với Dow, Elliott, Gann

### Nhược điểm
- Khối lượng khó phân tích
- Cần theo dõi tin tức kinh tế

## Cổ phiếu (SPY, QQQ)

### Đặc điểm
- **Volatility:** Trung bình (15-25% mỗi năm)
- **Liquidity:** Cao (thị trường lớn)
- **Trending:** Mạnh (xu hướng rõ ràng)
- **Suitability Score:** 7.5/10

### Ưu điểm
- Khối lượng dễ phân tích
- Phù hợp với Wyckoff
- Biến động vừa phải

### Nhược điểm
- Chỉ giao dịch trong giờ thị trường
- Cần theo dõi tin tức công ty

## Hàng hóa (Gold, Oil)

### Đặc điểm
- **Volatility:** Cao (20-40% mỗi năm)
- **Liquidity:** Cao (thị trường lớn)
- **Trending:** Trung bình (xu hướng không rõ ràng)
- **Suitability Score:** 6.5/10

### Ưu điểm
- Khối lượng cao
- Phù hợp với Wyckoff, Gann

### Nhược điểm
- Xu hướng không rõ ràng
- Cần theo dõi tin tức toàn cầu

## Khuyến nghị

**Thị trường tốt nhất cho HITS:** Crypto (Bitcoin) và Forex (EUR/USD)`,
    category: "Phase3",
    order: 11,
    published: true,
  },

  // Knowledge & Skills
  {
    slug: "knowledge-skills",
    title: "Kiến thức & Kỹ năng Cần thiết",
    description: "5 kiến thức và kỹ năng cần thiết để sử dụng HITS",
    content: `# Kiến thức & Kỹ năng Cần thiết

## 1. Hiểu 5 Phương pháp Trading (100% ✅)

### Wyckoff Method
- Smart Money, Khối lượng, 3 Quy luật
- Chu kỳ 4 giai đoạn, Sơ đồ Tích lũy
- Công cụ: Point & Figure, Volume Analysis

### Dow Theory
- 6 Nguyên tắc, 3 Xu hướng
- Đỉnh/Đáy, Xác nhận Khối lượng
- Ứng dụng: Xác định xu hướng chính

### Gann Theory
- Góc Gann, Chu kỳ, Square of Nine
- Mục tiêu giá, Thời gian đảo chiều
- Ứng dụng: Dự báo giá và thời gian

### Elliott Wave
- 5 Sóng Impulse, 3 Sóng Corrective
- Tỷ lệ Fibonacci
- Ứng dụng: Xác định vị trí sóng

### Merrill Analysis
- Mô hình M & W, Triple M/W
- Head & Shoulders
- Ứng dụng: Nhận dạng đảo chiều

## 2. Hiểu cách Kết hợp 5 Phương pháp (100% ✅)

- Signal Score System (0-100)
- 3 Mức tín hiệu (Level 1, 2, 3)
- Công thức tính Signal Score

## 3. Hiểu Quản lý Rủi ro (100% ✅)

- Position Sizing
- Stop Loss
- Take Profit
- Risk-Reward Ratio

## 4. Hiểu Backtesting & Optimization (⏳)

- Quy trình Backtesting 4 bước
- Metrics quan trọng (Win Rate, Profit Factor, Sharpe Ratio)
- Optimization (Tối ưu hóa tham số)
- Cảnh báo Overfitting

## 5. Hiểu Tâm lý Giao dịch (⏳)

- 4 Cảm xúc chính (Sợ hãi, Tham lam, Hy vọng, Hối hận)
- 4 Kỹ năng quản lý (Kiểm soát cảm xúc, Kỷ luật, Kiên nhẫn, Linh hoạt)
- 10 Quy tắc Tâm lý Giao dịch`,
    category: "Knowledge",
    order: 12,
    published: true,
  },

  // System Requirements
  {
    slug: "system-requirements",
    title: "Yêu cầu Hệ thống & Checklist",
    description: "Những gì cần thiết để xây dựng hệ thống giao dịch hoàn chỉnh",
    content: `# Yêu cầu Hệ thống & Checklist

## Kiến thức & Kỹ năng (50% ✅)

- [x] Hiểu 5 Phương pháp Trading
- [x] Hiểu cách Kết hợp 5 Phương pháp
- [x] Hiểu Quản lý Rủi ro
- [ ] Hiểu Backtesting & Optimization
- [ ] Hiểu Tâm lý Giao dịch

## Công cụ & Phần mềm (53% ✅)

- [x] TradingView (Biểu đồ)
- [x] Python (Backtesting)
- [x] Excel (Phân tích)
- [ ] Amibroker (Backtesting nâng cao)
- [ ] Telegram Bot (Thông báo tín hiệu)

## Dữ liệu & Tài nguyên (50% ✅)

- [x] Dữ liệu giá lịch sử (5 năm)
- [x] Khối lượng giao dịch
- [ ] Dữ liệu tin tức kinh tế
- [ ] Dữ liệu Sentiment (Cảm xúc thị trường)

## Quy trình & Phương pháp (30% ✅)

- [x] Quy trình Backtesting
- [ ] Quy trình Optimization
- [ ] Quy trình Live Trading
- [ ] Quy trình Quản lý Rủi ro

## Quản lý & Tổ chức (13% ✅)

- [x] Checklist Giao dịch
- [ ] Nhật ký Giao dịch
- [ ] Báo cáo Hiệu suất
- [ ] Kế hoạch Cải thiện

## Tổng cộng: 31% ✅

Lộ trình: 12 tuần để hoàn thành 100%`,
    category: "Requirements",
    order: 13,
    published: true,
  },
];

async function seed() {
  try {
    const db = await getDb();
    if (!db) {
      console.error("Database not available");
      process.exit(1);
    }

    console.log("Seeding database with complete content...");

    for (const data of contentData) {
      await db.insert(contentPages).values(data);
      console.log(`✓ Added: ${data.title}`);
    }

    console.log("\n✅ Database seeded successfully with all content!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seed();

