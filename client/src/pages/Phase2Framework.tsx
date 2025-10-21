import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function Phase2Framework() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <a className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <ArrowLeft className="w-5 h-5" />
                Quay lại
              </a>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Phase 2: Framework Lý thuyết Tổng hợp</h1>
              <p className="text-slate-600 dark:text-slate-400">Kết hợp Wyckoff, Dow, Gann, Elliott và Merrill</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Table of Contents */}
        <Card className="mb-8 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>Mục lục</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>1. Giới thiệu Framework</li>
              <li>2. Phân tích Tương tác giữa các Phương pháp</li>
              <li>3. Hệ thống Tín hiệu Tổng hợp</li>
              <li>4. Chiến lược Điểm Vào/Thoát</li>
              <li>5. Quản lý Rủi ro</li>
              <li>6. Phân tích Thị trường Phù hợp</li>
              <li>7. Quy trình Giao dịch Bước-theo-bước</li>
              <li>8. Kết luận</li>
            </ol>
          </CardContent>
        </Card>

        {/* Tabs for different sections */}
        <Tabs defaultValue="introduction" className="w-full space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
            <TabsTrigger value="introduction" className="text-xs">Giới thiệu</TabsTrigger>
            <TabsTrigger value="interactions" className="text-xs">Tương tác</TabsTrigger>
            <TabsTrigger value="signals" className="text-xs">Tín hiệu</TabsTrigger>
            <TabsTrigger value="entry-exit" className="text-xs">Vào/Thoát</TabsTrigger>
            <TabsTrigger value="risk" className="text-xs">Rủi ro</TabsTrigger>
            <TabsTrigger value="markets" className="text-xs">Thị trường</TabsTrigger>
            <TabsTrigger value="process" className="text-xs">Quy trình</TabsTrigger>
            <TabsTrigger value="conclusion" className="text-xs">Kết luận</TabsTrigger>
          </TabsList>

          {/* Section 1: Introduction */}
          <TabsContent value="introduction" className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">1. Giới thiệu Framework</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-slate-600 dark:text-slate-400">
                <p>
                  Phương pháp trading tổng hợp này được xây dựng dựa trên nguyên tắc rằng không có phương pháp nào là hoàn hảo cho tất cả các điều kiện thị trường. Thay vào đó, bằng cách kết hợp thế mạnh của năm phương pháp hàng đầu, chúng ta có thể tạo ra một hệ thống giao dịch mạnh mẽ, linh hoạt và có khả năng thích ứng cao.
                </p>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Triết lý Cơ bản</h3>
                  <div className="space-y-4">
                    <Card className="border-slate-200 dark:border-slate-800 bg-blue-50 dark:bg-blue-950/30">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Nguyên tắc 1: Xác nhận Đa chiều</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Một tín hiệu mạnh nhất khi nó được xác nhận bởi nhiều phương pháp độc lập. Nếu Wyckoff chỉ ra một giai đoạn tích lũy, Dow xác nhận xu hướng tăng, Elliott dự báo mục tiêu giá, Gann xác định thời gian đảo chiều, và Merrill nhận diện mô hình đảo chiều, thì xác suất thành công rất cao.
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800 bg-green-50 dark:bg-green-950/30">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Nguyên tắc 2: Sử dụng Công cụ Đúng cho Tình huống Đúng</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Mỗi phương pháp có điểm mạnh riêng. Wyckoff tốt cho xác định giai đoạn tích lũy/phân phối, Dow tốt cho xác định xu hướng chính, Gann tốt cho dự báo thời gian, Elliott tốt cho dự báo mục tiêu giá, Merrill tốt cho xác định mô hình đảo chiều. Chúng ta sử dụng công cụ phù hợp cho mỗi tình huống.
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800 bg-purple-50 dark:bg-purple-950/30">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Nguyên tắc 3: Quản lý Rủi ro Chặt chẽ</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Dù có bao nhiêu xác nhận, rủi ro vẫn tồn tại. Chúng ta sử dụng stop-loss chặt chẽ, position sizing thích hợp, và risk-reward ratio tối thiểu 1:2.
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Section 2: Interactions */}
          <TabsContent value="interactions" className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">2. Phân tích Tương tác giữa các Phương pháp</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-slate-600 dark:text-slate-400">
                <div className="space-y-6">
                  {[
                    {
                      title: "Wyckoff + Dow",
                      interaction: "Wyckoff cung cấp chi tiết về giai đoạn tích lũy/phân phối, trong khi Dow cung cấp cái nhìn tổng thể về xu hướng chính.",
                      usage: "Sử dụng Dow Theory để xác định xu hướng chính (tăng, giảm, hay ngang). Sau đó, sử dụng Wyckoff để xác định giai đoạn tích lũy (trong xu hướng tăng) hoặc phân phối (trong xu hướng giảm).",
                      example: "Nếu thị trường đang trong xu hướng tăng chính (Dow), và Wyckoff chỉ ra một giai đoạn tích lũy với khối lượng tăng, thì xác suất của một xu hướng tăng mạnh là rất cao."
                    },
                    {
                      title: "Wyckoff + Elliott Wave",
                      interaction: "Wyckoff xác định giai đoạn thị trường (tích lũy/phân phối), Elliott Wave xác định vị trí trong chu kỳ sóng.",
                      usage: "Sử dụng Elliott Wave để xác định vị trí hiện tại trong chu kỳ sóng. Sử dụng Wyckoff để xác nhận giai đoạn.",
                      example: "Nếu Elliott chỉ ra sóng 2 (điều chỉnh), Wyckoff nên chỉ ra khối lượng giảm, xác nhận rằng đây là một điều chỉnh tạm thời, không phải một sự đảo chiều."
                    },
                    {
                      title: "Dow + Gann",
                      interaction: "Dow xác định xu hướng chính, Gann dự báo thời gian đảo chiều.",
                      usage: "Sử dụng Dow để xác định xu hướng chính. Sử dụng Gann để dự báo khi nào xu hướng này có thể đảo chiều.",
                      example: "Nếu Dow chỉ ra xu hướng tăng, nhưng Gann dự báo một thời gian đảo chiều trong 3 ngày tới, chúng ta có thể tìm kiếm các tín hiệu cảnh báo từ các phương pháp khác."
                    },
                    {
                      title: "Elliott Wave + Fibonacci (Gann)",
                      interaction: "Elliott Wave xác định vị trí sóng, Fibonacci xác định mục tiêu giá.",
                      usage: "Sử dụng Elliott Wave để xác định vị trí sóng. Sử dụng Fibonacci để tính mục tiêu giá cho sóng tiếp theo.",
                      example: "Nếu Elliott chỉ ra sóng 3 đang phát triển, Fibonacci có thể chỉ ra mục tiêu giá là 1.618 lần chiều cao của sóng 1."
                    },
                    {
                      title: "Merrill + Elliott Wave",
                      interaction: "Merrill xác định mô hình đảo chiều, Elliott Wave xác định vị trí sóng.",
                      usage: "Sử dụng Elliott Wave để xác định vị trí sóng. Sử dụng Merrill để xác nhận các mô hình đảo chiều.",
                      example: "Nếu Elliott chỉ ra kết thúc sóng 5 và Merrill chỉ ra mô hình M3 hoặc M4, đây là xác nhận mạnh mẽ của một đảo chiều."
                    },
                    {
                      title: "Gann + Merrill",
                      interaction: "Gann dự báo thời gian, Merrill xác định mô hình.",
                      usage: "Sử dụng Gann để dự báo thời gian đảo chiều. Sử dụng Merrill để xác nhận bằng các mô hình.",
                      example: "Nếu Gann dự báo một đảo chiều trong 5 ngày, và Merrill chỉ ra một mô hình M2 hoặc M3, đây là xác nhận mạnh mẽ."
                    }
                  ].map((item, idx) => (
                    <Card key={idx} className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white mb-1">Tương tác:</p>
                          <p>{item.interaction}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white mb-1">Cách sử dụng:</p>
                          <p>{item.usage}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white mb-1">Ví dụ:</p>
                          <p>{item.example}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Section 3: Signal System */}
          <TabsContent value="signals" className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">3. Hệ thống Tín hiệu Tổng hợp</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-slate-600 dark:text-slate-400">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Cấp độ Tín hiệu</h3>
                  <div className="space-y-3">
                    <Card className="border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base text-green-700 dark:text-green-400">Cấp độ 3: Tín hiệu Mạnh</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        4-5 phương pháp xác nhận. Xác suất thành công: 75-85%. Có thể giao dịch với position size lớn hơn.
                      </CardContent>
                    </Card>

                    <Card className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base text-blue-700 dark:text-blue-400">Cấp độ 2: Tín hiệu Trung bình</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        3 phương pháp xác nhận. Xác suất thành công: 60-70%. Có thể giao dịch với position size nhỏ.
                      </CardContent>
                    </Card>

                    <Card className="border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/30">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base text-gray-700 dark:text-gray-400">Cấp độ 1: Tín hiệu Yếu</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        1-2 phương pháp xác nhận. Xác suất thành công: 40-50%. Không nên giao dịch ở cấp độ này.
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Công thức Tính Điểm Tín hiệu</h3>
                  <Card className="border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                    <CardContent className="pt-6 font-mono text-sm">
                      <p className="mb-4">Signal Score = (Dow × 1.5) + (Wyckoff × 2) + (Elliott × 1) + (Gann × 1.5) + (Merrill × 1.5)</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Trong đó: Mỗi phương pháp được gán giá trị 0 (không xác nhận) hoặc 1 (xác nhận)<br/>
                        Hệ số trọng số phản ánh độ tin cậy của mỗi phương pháp
                      </p>
                    </CardContent>
                  </Card>
                  <p className="mt-4 text-sm">
                    <strong>Ví dụ:</strong> Nếu Dow, Wyckoff, Elliott, Gann, và Merrill đều xác nhận một tín hiệu mua:
                    Signal Score = (1 × 1.5) + (1 × 2) + (1 × 1) + (1 × 1.5) + (1 × 1.5) = 7.5 → Tín hiệu rất mạnh (Cấp độ 3)
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Bảng Tín hiệu Mua (Long)</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-slate-300 dark:border-slate-700">
                          <th className="text-left py-2 px-3 font-semibold">Phương pháp</th>
                          <th className="text-left py-2 px-3 font-semibold">Tín hiệu Mua</th>
                          <th className="text-left py-2 px-3 font-semibold">Độ Tin cậy</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <td className="py-2 px-3 font-semibold">Dow</td>
                          <td className="py-2 px-3">Xu hướng chính tăng, Secondary trend tăng, Volume tăng</td>
                          <td className="py-2 px-3">Cao</td>
                        </tr>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <td className="py-2 px-3 font-semibold">Wyckoff</td>
                          <td className="py-2 px-3">Kết thúc giai đoạn tích lũy, Spring xác nhận, SOS xuất hiện</td>
                          <td className="py-2 px-3">Cao</td>
                        </tr>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <td className="py-2 px-3 font-semibold">Elliott</td>
                          <td className="py-2 px-3">Sóng 1, 3, 5 phát triển, Không ở sóng 2 hoặc 4</td>
                          <td className="py-2 px-3">Trung bình</td>
                        </tr>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <td className="py-2 px-3 font-semibold">Gann</td>
                          <td className="py-2 px-3">Giá vượt qua 1X1 angle, Thời gian chu kỳ đảo chiều lên</td>
                          <td className="py-2 px-3">Trung bình</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold">Merrill</td>
                          <td className="py-2 px-3">Mô hình W hoàn thành, W-shaped reversal</td>
                          <td className="py-2 px-3">Cao</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Section 4: Entry/Exit */}
          <TabsContent value="entry-exit" className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">4. Chiến lược Điểm Vào/Thoát</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-slate-600 dark:text-slate-400">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Chiến lược Điểm Vào</h3>
                  <div className="space-y-3">
                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Chiến lược 1: Điểm Vào Tích cực (Aggressive Entry)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Sử dụng cho tín hiệu Cấp độ 3 (rất mạnh). Chúng ta vào ngay khi tín hiệu xuất hiện, không chờ xác nhận thêm. Mục tiêu lợi nhuận cao hơn, nhưng rủi ro cũng cao hơn.
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Chiến lược 2: Điểm Vào Bảo thủ (Conservative Entry)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Sử dụng cho tín hiệu Cấp độ 2 (trung bình). Chúng ta chờ một xác nhận bổ sung trước khi vào. Ví dụ, chờ giá phá vỡ một mức kháng cự, hoặc chờ một nến xác nhận.
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Chiến lược 3: Điểm Vào Từng phần (Scaled Entry)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Sử dụng cho tất cả các tín hiệu. Chúng ta chia position thành 3-4 phần, vào từng phần khi các xác nhận bổ sung xuất hiện. Điều này giảm rủi ro và tăng xác suất thành công.
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Chiến lược Điểm Thoát</h3>
                  <div className="space-y-3">
                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Thoát Lợi nhuận (Take Profit)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm space-y-2">
                        <p>Chúng ta sử dụng Elliott Wave để xác định mục tiêu lợi nhuận. Mục tiêu chính là kết thúc sóng 3 hoặc sóng 5. Chúng ta cũng có thể sử dụng Fibonacci để tính các mục tiêu phụ (0.618, 1.0, 1.618).</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>TP1: 50% mục tiêu Elliott Wave</li>
                          <li>TP2: 100% mục tiêu Elliott Wave</li>
                          <li>TP3: 150% mục tiêu Elliott Wave</li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Thoát Lỗ (Stop Loss)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Chúng ta đặt stop-loss ở mức hỗ trợ/kháng cự gần nhất, hoặc ở mức phá vỡ mô hình Merrill. Nếu không có mức hỗ trợ/kháng cự rõ ràng, chúng ta sử dụng ATR (Average True Range) để tính stop-loss.
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Thoát Theo xu hướng (Trailing Stop)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Khi lợi nhuận đạt 50% mục tiêu, chúng ta di chuyển stop-loss lên mức vào, để bảo vệ lợi nhuận. Sau đó, chúng ta di chuyển stop-loss theo xu hướng, sử dụng các mức hỗ trợ động (moving average, Gann angles).
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Ví dụ Điểm Vào/Thoát</h3>
                  <Card className="border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                    <CardContent className="pt-6 space-y-2 text-sm">
                      <p><strong>Tình huống:</strong> Tín hiệu mua Cấp độ 3 xuất hiện ở giá 100.</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li><strong>Điểm Vào:</strong> 100 (hoặc 101 nếu chờ xác nhận)</li>
                        <li><strong>Stop Loss:</strong> 95 (mức hỗ trợ gần nhất)</li>
                        <li><strong>Take Profit 1:</strong> 110 (50% mục tiêu Elliott Wave)</li>
                        <li><strong>Take Profit 2:</strong> 120 (100% mục tiêu Elliott Wave)</li>
                        <li><strong>Take Profit 3:</strong> 130 (150% mục tiêu Elliott Wave)</li>
                      </ul>
                      <p className="mt-3">Chúng ta thoát 1/3 position ở TP1, 1/3 ở TP2, và 1/3 ở TP3 (hoặc khi tín hiệu đảo chiều xuất hiện).</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Section 5: Risk Management */}
          <TabsContent value="risk" className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">5. Quản lý Rủi ro</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-slate-600 dark:text-slate-400">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Position Sizing</h3>
                  <Card className="border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                    <CardContent className="pt-6 font-mono text-sm">
                      <p className="mb-4">Position Size = (Account Risk %) / (Stop Loss Distance %)</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        <strong>Ví dụ:</strong> Nếu chúng ta sẵn sàng rủi ro 1% tài khoản (1000 USD trên tài khoản 100,000 USD), và stop-loss là 5% (5 USD trên giá vào 100 USD), thì:
                        Position Size = 1000 / 5 = 200 shares (hoặc tương đương)
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Risk-Reward Ratio</h3>
                  <Card className="border-slate-200 dark:border-slate-800">
                    <CardContent className="pt-6 text-sm space-y-3">
                      <p>Chúng ta chỉ giao dịch nếu risk-reward ratio tối thiểu là 1:2. Điều này có nghĩa là lợi nhuận tiềm năng phải gấp đôi rủi ro tiềm năng.</p>
                      <p><strong>Ví dụ:</strong> Nếu stop-loss là 5 USD, thì mục tiêu lợi nhuận phải ít nhất 10 USD.</p>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quản lý Danh mục</h3>
                  <Card className="border-slate-200 dark:border-slate-800">
                    <CardContent className="pt-6 text-sm space-y-2">
                      <p>Chúng ta giới hạn số lượng giao dịch mở cùng một lúc:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Tối đa 3-5 giao dịch mở cùng một lúc</li>
                        <li>Tối đa 20% tài khoản trên một giao dịch</li>
                        <li>Tối đa 50% tài khoản trên các giao dịch cùng chiều (tất cả long hoặc tất cả short)</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Quản lý Tâm lý</h3>
                  <Card className="border-slate-200 dark:border-slate-800">
                    <CardContent className="pt-6 text-sm space-y-2">
                      <p>Chúng ta tuân thủ nghiêm ngặt các quy tắc giao dịch:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Không giao dịch nếu tín hiệu không đạt cấp độ 2 trở lên</li>
                        <li>Không thay đổi stop-loss sau khi vào</li>
                        <li>Không giao dịch quá nhiều trong một ngày (tối đa 3-5 giao dịch)</li>
                        <li>Nghỉ ngơi khi mất 2-3 giao dịch liên tiếp</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Section 6: Market Analysis */}
          <TabsContent value="markets" className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">6. Phân tích Thị trường Phù hợp</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-slate-600 dark:text-slate-400">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Tiêu chí Lựa chọn Thị trường</h3>
                  <div className="space-y-3">
                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">1. Tính Thanh khoản Cao</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Thị trường phải có thanh khoản cao để chúng ta có thể vào/thoát dễ dàng. Điều này loại trừ các cặp forex exotics hoặc các altcoins nhỏ.
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">2. Biến động Vừa phải</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Thị trường phải có biến động đủ để tạo lợi nhuận, nhưng không quá cao để gây rủi ro. Biến động quá thấp (&lt; 0.5% hàng ngày) sẽ tạo ra các tín hiệu giả, biến động quá cao (&gt; 5% hàng ngày) sẽ khó quản lý rủi ro.
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">3. Xu hướng Rõ ràng</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Thị trường phải có xu hướng rõ ràng (tăng hoặc giảm), không phải ngang. Phương pháp này không hoạt động tốt trong các thị trường ngang.
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">4. Dữ liệu Lịch sử Dài</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm">
                        Chúng ta cần dữ liệu lịch sử ít nhất 2-3 năm để backtesting và xác nhận các mô hình.
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Đánh giá Các Thị trường Chính</h3>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Crypto (Bitcoin, Ethereum)",
                        pros: ["Thanh khoản rất cao", "Giao dịch 24/7", "Biến động cao → Cơ hội lợi nhuận lớn", "Xu hướng rõ ràng", "Dữ liệu lịch sử dài"],
                        cons: ["Biến động quá cao", "Tín hiệu giả thường xuyên", "Bị ảnh hưởng tin tức đột ngột"],
                        recommendation: "Bitcoin & Ethereum trên khung hàng ngày"
                      },
                      {
                        name: "Forex (EUR/USD, GBP/USD)",
                        pros: ["Thanh khoản rất cao", "Biến động vừa phải (0.5-1.5%)", "Xu hướng rõ ràng", "Dữ liệu lịch sử rất dài", "Giao dịch liên tục"],
                        cons: ["Bị ảnh hưởng báo cáo kinh tế", "Thị trường ngang thường xuyên", "Các cặp khác nhau có đặc điểm khác"],
                        recommendation: "EUR/USD, GBP/USD trên khung hàng ngày"
                      },
                      {
                        name: "Cổ phiếu (S&P 500, NASDAQ)",
                        pros: ["Thanh khoản cao", "Biến động vừa phải", "Xu hướng dài hạn rõ ràng", "Dữ liệu lịch sử rất dài"],
                        cons: ["Chỉ giao dịch trong giờ làm việc", "Bị ảnh hưởng tin tức công ty", "Khó giao dịch short"],
                        recommendation: "S&P 500, NASDAQ trên khung hàng ngày"
                      },
                      {
                        name: "Hàng hóa (Gold, Oil)",
                        pros: ["Thanh khoản cao", "Biến động vừa phải", "Xu hướng dài hạn rõ ràng", "Dữ liệu lịch sử dài"],
                        cons: ["Bị ảnh hưởng yếu tố toàn cầu", "Sự kiện đột ngột gây biến động", "Thị trường ngang thường xuyên"],
                        recommendation: "Gold & Oil trên khung hàng ngày"
                      }
                    ].map((market, idx) => (
                      <Card key={idx} className="border-slate-200 dark:border-slate-800">
                        <CardHeader>
                          <CardTitle className="text-base">{market.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                          <div>
                            <p className="font-semibold text-green-600 dark:text-green-400 mb-2">✅ Ưu điểm:</p>
                            <ul className="list-disc list-inside space-y-1">
                              {market.pros.map((pro, i) => <li key={i}>{pro}</li>)}
                            </ul>
                          </div>
                          <div>
                            <p className="font-semibold text-red-600 dark:text-red-400 mb-2">❌ Nhược điểm:</p>
                            <ul className="list-disc list-inside space-y-1">
                              {market.cons.map((con, i) => <li key={i}>{con}</li>)}
                            </ul>
                          </div>
                          <p className="font-semibold text-slate-900 dark:text-white">📊 Khuyến nghị: {market.recommendation}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30">
                  <CardHeader>
                    <CardTitle className="text-base">🎯 Thị trường Được Khuyến nghị Nhất</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-3">
                    <p><strong>Crypto (Bitcoin, Ethereum) và Forex (EUR/USD, GBP/USD)</strong> là các thị trường được khuyến nghị nhất cho phương pháp tổng hợp này.</p>
                    <p><strong>Lý do:</strong></p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Thanh khoản cao</li>
                      <li>Biến động vừa phải</li>
                      <li>Xu hướng rõ ràng</li>
                      <li>Dữ liệu lịch sử dài</li>
                      <li>Giao dịch 24/7 (Crypto) hoặc liên tục (Forex)</li>
                    </ul>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Section 7: Trading Process */}
          <TabsContent value="process" className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">7. Quy trình Giao dịch 10 Bước</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-slate-600 dark:text-slate-400">
                <div className="space-y-4">
                  {[
                    {
                      step: 1,
                      title: "Phân tích Xu hướng Chính (Dow Theory)",
                      description: "Xem biểu đồ hàng ngày, xác định xu hướng chính (tăng/giảm/ngang), kiểm tra volume"
                    },
                    {
                      step: 2,
                      title: "Xác định Giai đoạn Tích lũy/Phân phối (Wyckoff)",
                      description: "Tìm kiếm các mô hình tích lũy/phân phối, dấu hiệu Spring/LPSY, kiểm tra volume spread"
                    },
                    {
                      step: 3,
                      title: "Xác định Vị trí Sóng (Elliott Wave)",
                      description: "Đếm các sóng, xác định vị trí hiện tại, tính mục tiêu giá bằng Fibonacci"
                    },
                    {
                      step: 4,
                      title: "Xác định Thời gian Đảo chiều (Gann)",
                      description: "Vẽ Gann angles, xác định mức hỗ trợ/kháng cự, xác định chu kỳ thời gian"
                    },
                    {
                      step: 5,
                      title: "Xác định Mô hình Đảo chiều (Merrill)",
                      description: "Tìm kiếm mô hình M/W, xác định điểm vào/thoát, tính mục tiêu giá"
                    },
                    {
                      step: 6,
                      title: "Tính Điểm Tín hiệu",
                      description: "Sử dụng công thức Signal Score để tính tổng điểm từ 5 phương pháp"
                    },
                    {
                      step: 7,
                      title: "Xác định Điểm Vào/Thoát",
                      description: "Dựa trên Signal Score, chọn chiến lược vào, xác định stop-loss và take-profit"
                    },
                    {
                      step: 8,
                      title: "Thực hiện Giao dịch",
                      description: "Đặt lệnh mua/bán, đặt stop-loss, đặt take-profit, ghi chú lý do"
                    },
                    {
                      step: 9,
                      title: "Quản lý Giao dịch",
                      description: "Theo dõi tín hiệu đảo chiều, điều chỉnh stop-loss, thoát sớm nếu cần"
                    },
                    {
                      step: 10,
                      title: "Ghi chép & Phân tích",
                      description: "Ghi chép kết quả, phân tích lý do thành công/thất bại, rút kinh nghiệm"
                    }
                  ].map((item) => (
                    <Card key={item.step} className="border-slate-200 dark:border-slate-800">
                      <CardHeader className="pb-3">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm">
                            {item.step}
                          </div>
                          <div>
                            <CardTitle className="text-base">{item.title}</CardTitle>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="text-sm">
                        {item.description}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Section 8: Conclusion */}
          <TabsContent value="conclusion" className="space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl">8. Kết luận</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 text-slate-600 dark:text-slate-400">
                <p>
                  Phương pháp trading tổng hợp này kết hợp thế mạnh của năm phương pháp hàng đầu để tạo ra một hệ thống giao dịch mạnh mẽ, linh hoạt và có khả năng thích ứng cao. Bằng cách sử dụng xác nhận đa chiều, chúng ta có thể giảm tín hiệu giả và tăng xác suất thành công.
                </p>

                <p>
                  Tuy nhiên, điều quan trọng nhất là tuân thủ nghiêm ngặt các quy tắc giao dịch, quản lý rủi ro chặt chẽ, và liên tục học hỏi từ các giao dịch của mình. Không có phương pháp nào là hoàn hảo, nhưng bằng cách kết hợp các phương pháp tốt nhất và quản lý rủi ro tốt, chúng ta có thể đạt được lợi nhuận nhất quán.
                </p>

                <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30">
                  <CardHeader>
                    <CardTitle className="text-base text-amber-700 dark:text-amber-400">📝 Lưu ý Quan trọng</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm">
                    Framework này được cung cấp cho mục đích giáo dục. Luôn tiến hành backtesting và paper trading trước khi giao dịch với tiền thật. Quản lý rủi ro chặt chẽ là chìa khóa thành công trong trading.
                  </CardContent>
                </Card>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Các Bước Tiếp theo</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Phase 3: Phân tích Thị trường Phù hợp (Crypto, Forex, Cổ phiếu, Hàng hóa)</li>
                    <li>Phase 4: Triển khai & Backtesting trên dữ liệu lịch sử</li>
                    <li>Phase 5: Paper trading (giao dịch ảo) để kiểm tra phương pháp</li>
                    <li>Phase 6: Triển khai giao dịch thực tế với position size nhỏ</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-slate-600 dark:text-slate-400">
            <p>© 2025 Trading Methods Research. All rights reserved.</p>
            <p className="mt-2">Phase 2: Framework Lý thuyết Tổng hợp</p>
            <p className="mt-2">Tác giả: Manus AI | Ngày: 21 tháng 10 năm 2025</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

