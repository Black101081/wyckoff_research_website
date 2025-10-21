import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Trading Methods Research</h1>
              <p className="text-slate-600 dark:text-slate-400">Comprehensive Study of Five Trading Systems</p>
            </div>
            <Badge variant="secondary" className="text-sm">v3.0 - Complete Analysis</Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Introduction */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Năm Phương pháp Trading Hàng đầu</CardTitle>
              <CardDescription>Nghiên cứu toàn diện về Wyckoff, Dow, Gann, Elliott và Merrill</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300">
                Trong lịch sử phân tích kỹ thuật, năm nhân vật nổi bật đã phát triển các phương pháp giao dịch được sử dụng rộng rãi cho đến ngày nay. Những phương pháp này không chỉ là các công cụ giao dịch mà còn là những triết lý về cách thị trường hoạt động.
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Mỗi phương pháp có những điểm mạnh riêng, những ứng dụng cụ thể, và những hạn chế nhất định. Tài liệu này cung cấp một cái nhìn toàn diện về năm phương pháp này, bao gồm lịch sử, nguyên lý cơ bản, ứng dụng thực tế, phân tích SWOT chi tiết, và so sánh toàn diện.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mt-6">
                {[
                  { name: "Wyckoff", color: "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800", year: "1900s" },
                  { name: "Dow", color: "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800", year: "1900s" },
                  { name: "Gann", color: "bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800", year: "1920s" },
                  { name: "Elliott", color: "bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800", year: "1930s" },
                  { name: "Merrill", color: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800", year: "1980s" }
                ].map((method) => (
                  <Card key={method.name} className={`${method.color} border`}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">{method.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-xs text-slate-600 dark:text-slate-400">
                      Phát triển: {method.year}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Trading Methods Overview */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Tổng quan Năm Phương pháp</h2>
          <Tabs defaultValue="wyckoff" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="wyckoff">Wyckoff</TabsTrigger>
              <TabsTrigger value="dow">Dow</TabsTrigger>
              <TabsTrigger value="gann">Gann</TabsTrigger>
              <TabsTrigger value="elliott">Elliott</TabsTrigger>
              <TabsTrigger value="merrill">Merrill</TabsTrigger>
            </TabsList>

            <TabsContent value="wyckoff" className="space-y-4">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>Wyckoff Method</CardTitle>
                  <CardDescription>Phương pháp Wyckoff - Phân tích Cung & Cầu</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Tác giả:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Richard D. Wyckoff (1873-1934)</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Công cụ Chính:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Tích lũy/Phân phối, VSA (Volume Spread Analysis), Chu kỳ thị trường 4 giai đoạn</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Nguyên lý Cơ bản:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Ba quy luật: Cung-Cầu, Nguyên nhân-Kết quả, Nỗ lực-Kết quả</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Ưu điểm:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Dựa trên nguyên lý cung-cầu cơ bản, được sử dụng bởi các tổ chức lớn, rủi ro thấp</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="dow" className="space-y-4">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>Dow Theory</CardTitle>
                  <CardDescription>Lý thuyết Dow - Nền tảng Phân tích Kỹ thuật</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Tác giả:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Charles H. Dow (1851-1902)</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Công cụ Chính:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Xu hướng chính, Secondary trends, Volume confirmation</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Sáu Tenet:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Thị trường chiết khấu mọi thứ, Ba loại xu hướng, Ba giai đoạn, Xác nhận lẫn nhau, Khối lượng xác nhận, Xu hướng tiếp tục</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Ưu điểm:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Đơn giản, dễ hiểu, được chứng minh qua 100+ năm, nền tảng của phân tích kỹ thuật</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="gann" className="space-y-4">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>Gann Theory</CardTitle>
                  <CardDescription>Lý thuyết Gann - Giá & Thời gian</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Tác giả:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">W.D. Gann (1878-1955)</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Công cụ Chính:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Gann Angles (1X1, 1X2, 2X1), Square of Nine, Time Cycles</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Nguyên lý Cơ bản:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Cân bằng giữa giá và thời gian, Hình học thị trường, Chu kỳ lặp lại</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Ưu điểm:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Dự báo thời gian chính xác, Kết hợp giá và thời gian, Công cụ hình học mạnh mẽ</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="elliott" className="space-y-4">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>Elliott Wave Theory</CardTitle>
                  <CardDescription>Lý thuyết Sóng Elliott - Mô hình Fractal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Tác giả:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Ralph Nelson Elliott (1871-1948)</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Công cụ Chính:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Impulse Waves (5 sóng), Corrective Waves (3 sóng), Tỷ lệ Fibonacci</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Nguyên lý Cơ bản:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Mô hình sóng lặp lại, Tâm lý nhà đầu tư, Hành động-Phản ứng</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Ưu điểm:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Mô hình fractal, Tỷ lệ Fibonacci, Dự báo mục tiêu chính xác</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="merrill" className="space-y-4">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>Merrill Analysis</CardTitle>
                  <CardDescription>Phân tích Merrill - Mô hình M & W</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Tác giả:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Arthur A. Merrill (1911-2002)</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Công cụ Chính:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">32 Mô hình (16 M + 16 W), 5-point chart patterns</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Nguyên lý Cơ bản:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Mô hình hình học 5 điểm, Mô hình phản chiếu, Toán học</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Ưu điểm:</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Mô hình toán học, Số lượng hạn chế, Tính chính xác cao</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Comparison Table */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Bảng So sánh Chi tiết</CardTitle>
              <CardDescription>So sánh các đặc điểm chính của năm phương pháp</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-300 dark:border-slate-700">
                      <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Tiêu chí</th>
                      <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Wyckoff</th>
                      <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Dow</th>
                      <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Gann</th>
                      <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Elliott</th>
                      <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Merrill</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Độ Phức tạp</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Thấp</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Khó Học</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Khó</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Dễ</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Rất khó</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Khó</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Tính Chủ quan</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Thấp</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Rất cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Mục tiêu Giá</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Dự báo Thời gian</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Phổ biến</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Rất cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Rất cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Thấp</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Rủi ro</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Thấp</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                      <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* SWOT Analysis */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Phân tích SWOT</h2>
          <Tabs defaultValue="wyckoff-swot" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="wyckoff-swot">Wyckoff</TabsTrigger>
              <TabsTrigger value="dow-swot">Dow</TabsTrigger>
              <TabsTrigger value="gann-swot">Gann</TabsTrigger>
              <TabsTrigger value="elliott-swot">Elliott</TabsTrigger>
              <TabsTrigger value="merrill-swot">Merrill</TabsTrigger>
            </TabsList>

            <TabsContent value="wyckoff-swot" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-l-4 border-green-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-green-700 dark:text-green-400">Strengths</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Dựa trên nguyên lý cung-cầu cơ bản</p>
                    <p>• Được sử dụng bởi các tổ chức lớn</p>
                    <p>• Rủi ro thấp</p>
                    <p>• Chu kỳ thị trường rõ ràng</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-red-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-red-700 dark:text-red-400">Weaknesses</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Yêu cầu kỹ năng cao</p>
                    <p>• Tính chủ quan cao</p>
                    <p>• Độ trễ tín hiệu</p>
                    <p>• Khó áp dụng khung ngắn</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-blue-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-blue-700 dark:text-blue-400">Opportunities</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Kết hợp với AI</p>
                    <p>• Ứng dụng trong crypto</p>
                    <p>• Giáo dục và đào tạo</p>
                    <p>• Phần mềm phân tích</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-yellow-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-yellow-700 dark:text-yellow-400">Threats</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Thị trường thay đổi</p>
                    <p>• Cạnh tranh từ các phương pháp khác</p>
                    <p>• Quá tải thông tin</p>
                    <p>• Tâm lý nhà giao dịch</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="dow-swot" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-l-4 border-green-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-green-700 dark:text-green-400">Strengths</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Nền tảng phân tích kỹ thuật</p>
                    <p>• Đơn giản và dễ hiểu</p>
                    <p>• Được chứng minh 100+ năm</p>
                    <p>• Áp dụng rộng rãi</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-red-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-red-700 dark:text-red-400">Weaknesses</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Độ trễ cao</p>
                    <p>• Tính chủ quan</p>
                    <p>• Không có mục tiêu giá</p>
                    <p>• Phân tích nhiều chỉ số</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-blue-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-blue-700 dark:text-blue-400">Opportunities</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Kết hợp với các phương pháp khác</p>
                    <p>• Quản lý danh mục</p>
                    <p>• Phân tích toàn cầu</p>
                    <p>• Giáo dục nhà đầu tư</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-yellow-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-yellow-700 dark:text-yellow-400">Threats</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Thị trường hiện đại phức tạp</p>
                    <p>• Tốc độ giao dịch cao</p>
                    <p>• Sự phân mảnh thị trường</p>
                    <p>• Cạnh tranh phương pháp hiện đại</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="gann-swot" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-l-4 border-green-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-green-700 dark:text-green-400">Strengths</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Dự báo thời gian chính xác</p>
                    <p>• Kết hợp giá và thời gian</p>
                    <p>• Công cụ hình học mạnh</p>
                    <p>• Dự báo mục tiêu giá</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-red-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-red-700 dark:text-red-400">Weaknesses</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Rất phức tạp</p>
                    <p>• Khó học và áp dụng</p>
                    <p>• Tính chủ quan cao</p>
                    <p>• Thiếu cơ sở khoa học</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-blue-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-blue-700 dark:text-blue-400">Opportunities</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Phần mềm chuyên biệt</p>
                    <p>• Kết hợp với AI</p>
                    <p>• Giáo dục chuyên biệt</p>
                    <p>• Quản lý rủi ro</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-yellow-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-yellow-700 dark:text-yellow-400">Threats</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Tính liên quan giảm</p>
                    <p>• Thị trường thay đổi</p>
                    <p>• Khó xác minh</p>
                    <p>• Cạnh tranh phương pháp khác</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="elliott-swot" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-l-4 border-green-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-green-700 dark:text-green-400">Strengths</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Mô hình fractal</p>
                    <p>• Tỷ lệ Fibonacci</p>
                    <p>• Dự báo mục tiêu</p>
                    <p>• Được sử dụng rộng rãi</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-red-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-red-700 dark:text-red-400">Weaknesses</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Tính chủ quan cực cao</p>
                    <p>• Khó học</p>
                    <p>• Tín hiệu muộn</p>
                    <p>• Khó xác minh</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-blue-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-blue-700 dark:text-blue-400">Opportunities</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Kết hợp phương pháp khác</p>
                    <p>• Ứng dụng crypto</p>
                    <p>• Phần mềm phân tích</p>
                    <p>• Giáo dục</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-yellow-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-yellow-700 dark:text-yellow-400">Threats</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Tính liên quan giảm</p>
                    <p>• Thị trường thay đổi</p>
                    <p>• Cạnh tranh phương pháp khác</p>
                    <p>• Tâm lý nhà giao dịch</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="merrill-swot" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-l-4 border-green-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-green-700 dark:text-green-400">Strengths</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Mô hình toán học</p>
                    <p>• Số lượng hạn chế</p>
                    <p>• Tính chính xác cao</p>
                    <p>• Tín hiệu rõ ràng</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-red-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-red-700 dark:text-red-400">Weaknesses</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Ít được biết đến</p>
                    <p>• Khó nhận diện mô hình</p>
                    <p>• Tính chủ quan</p>
                    <p>• Ít công cụ phần mềm</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-blue-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-blue-700 dark:text-blue-400">Opportunities</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Phát triển phần mềm</p>
                    <p>• Kết hợp phương pháp khác</p>
                    <p>• Giáo dục</p>
                    <p>• Ứng dụng crypto</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-yellow-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg text-yellow-700 dark:text-yellow-400">Threats</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                    <p>• Tính liên quan giảm</p>
                    <p>• Cạnh tranh phương pháp khác</p>
                    <p>• Thị trường thay đổi</p>
                    <p>• Khó xác minh</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Recommendations */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Khuyến nghị</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300">
                Không có phương pháp nào là "tốt nhất" cho tất cả các điều kiện thị trường. Nhà giao dịch thành công thường kết hợp nhiều phương pháp để tạo ra một hệ thống giao dịch toàn diện.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-900 dark:text-white">Chiến lược Kết hợp:</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li>• Sử dụng <strong>Dow Theory</strong> để xác định xu hướng chính</li>
                    <li>• Sử dụng <strong>Wyckoff</strong> để xác định giai đoạn tích lũy/phân phối</li>
                    <li>• Sử dụng <strong>Elliott Wave</strong> để dự báo mục tiêu giá</li>
                    <li>• Sử dụng <strong>Gann</strong> để xác định điểm đảo chiều thời gian</li>
                    <li>• Sử dụng <strong>Merrill</strong> để xác định mô hình đảo chiều</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-900 dark:text-white">Yếu tố Lựa chọn:</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li>• <strong>Phong cách giao dịch:</strong> Dài hạn hay ngắn hạn</li>
                    <li>• <strong>Thị trường:</strong> Cổ phiếu, forex, crypto, hàng hóa</li>
                    <li>• <strong>Khung thời gian:</strong> Hàng ngày, hàng giờ, hàng phút</li>
                    <li>• <strong>Kỹ năng:</strong> Mức độ hiểu biết về các phương pháp</li>
                    <li>• <strong>Tính cách:</strong> Khả năng chịu đựng rủi ro</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-slate-600 dark:text-slate-400">
            <p>© 2025 Trading Methods Research. All rights reserved.</p>
            <p className="mt-2">Nghiên cứu toàn diện về năm phương pháp trading hàng đầu</p>
            <p className="mt-2">Phiên bản 3.0 - Bao gồm Wyckoff, Dow, Gann, Elliott và Merrill</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

