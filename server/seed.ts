import { getDb } from "./db";
import { contentPages } from "../drizzle/schema";

const contentData = [
  {
    slug: "home",
    title: "Trang chủ",
    description: "Trang chủ của Nghiên cứu Phương pháp Giao dịch & HITS Framework",
    content: "Chào mừng đến với Nghiên cứu Toàn diện về Phương pháp Giao dịch và Phát triển HITS (Hệ thống Giao dịch Tích hợp Hài hòa)",
    category: "Home",
    order: 1,
    published: true,
  },
  {
    slug: "documentation",
    title: "Tài liệu",
    description: "Cơ sở kiến thức toàn diện với tổ chức khoa học",
    content: "Tài liệu chi tiết về 5 phương pháp giao dịch, framework lý thuyết, phân tích thị trường, và kiến thức cần thiết",
    category: "Documentation",
    order: 2,
    published: true,
  },
  {
    slug: "tasks",
    title: "Công việc",
    description: "Quản lý dự án và theo dõi tiến độ",
    content: "Danh sách công việc, checklist, và tiến độ của dự án nghiên cứu HITS Framework",
    category: "Tasks",
    order: 3,
    published: true,
  },
  {
    slug: "hits",
    title: "HITS",
    description: "Hệ thống Giao dịch Tích hợp Hài hòa",
    content: "Sản phẩm cuối cùng - HITS Framework với Signal Score System, Máy tính Tương tác, và Kết quả Backtesting",
    category: "HITS",
    order: 4,
    published: true,
  },
  {
    slug: "phase-1-trading-methods",
    title: "Phase 1: Năm Phương pháp Giao dịch",
    description: "Nghiên cứu chi tiết về Wyckoff, Dow, Gann, Elliott, và Merrill",
    content: `
# Năm Phương pháp Giao dịch Chính

## 1. Phương pháp Wyckoff
Phương pháp Wyckoff tập trung vào ba quy luật cơ bản: Luật Cung Cầu, Luật Hành động và Phản ứng, và Luật Sự Phân phối và Tích lũy.

## 2. Lý thuyết Dow
Lý thuyết Dow dựa trên sáu nguyên tắc chính về xu hướng thị trường và phân tích giá.

## 3. Lý thuyết Gann
Lý thuyết Gann sử dụng góc, chu kỳ thời gian, và các tỷ lệ toán học để dự báo giá.

## 4. Lý thuyết Elliott
Lý thuyết Elliott dựa trên mô hình sóng năm bước với các tỷ lệ Fibonacci.

## 5. Phân tích Merrill
Phân tích Merrill tập trung vào các mô hình M và W để nhận dạng xu hướng.
    `,
    category: "Phase1",
    order: 5,
    published: true,
  },
  {
    slug: "phase-2-framework",
    title: "Phase 2: Framework Lý thuyết Tích hợp",
    description: "Kết hợp 5 phương pháp thành một hệ thống thống nhất",
    content: `
# HITS Framework - Hệ thống Giao dịch Tích hợp Hài hòa

## Giới thiệu
HITS Framework là sự kết hợp khoa học của 5 phương pháp giao dịch hàng đầu để tạo ra một hệ thống giao dịch mạnh mẽ và hiệu quả.

## Signal Score System
Hệ thống tính điểm tín hiệu từ 0-10 dựa trên các tín hiệu từ 5 phương pháp.

## Quản lý Rủi ro
Position Sizing, Stop Loss, Take Profit, Risk-Reward Ratio.

## Chiến lược Vào/Thoát
Ba chiến lược vào (Aggressive, Conservative, Scaled) và cách tính lợi nhuận.
    `,
    category: "Phase2",
    order: 6,
    published: true,
  },
  {
    slug: "phase-3-market-analysis",
    title: "Phase 3: Phân tích Thị trường",
    description: "Phân tích 4 loại thị trường khác nhau",
    content: `
# Phân tích Thị trường cho HITS Framework

## Crypto (Bitcoin/Ethereum)
- Volatility: Cao
- Liquidity: Rất cao
- Trending: Rất mạnh
- Suitability Score: 9.5/10

## Forex (EUR/USD)
- Volatility: Trung bình
- Liquidity: Rất cao
- Trending: Mạnh
- Suitability Score: 8.5/10

## Cổ phiếu (SPY, QQQ)
- Volatility: Trung bình
- Liquidity: Cao
- Trending: Mạnh
- Suitability Score: 7.5/10

## Hàng hóa (Gold, Oil)
- Volatility: Cao
- Liquidity: Cao
- Trending: Trung bình
- Suitability Score: 6.5/10
    `,
    category: "Phase3",
    order: 7,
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

    console.log("Seeding database with content...");

    for (const data of contentData) {
      await db.insert(contentPages).values(data);
      console.log(`✓ Added: ${data.title}`);
    }

    console.log("\n✅ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seed();

