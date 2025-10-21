import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { BookOpen, TrendingUp, BarChart3, Target, Users, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Phương pháp Wyckoff</h1>
              <p className="text-sm text-slate-600">Nghiên cứu Toàn diện về Lý thuyết và Hệ thống Giao dịch</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <Badge variant="secondary" className="mb-2">
            <BookOpen className="h-3 w-3 mr-1" />
            Tài liệu Nghiên cứu
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Nghiên cứu Toàn diện về<br />
            <span className="text-blue-600">Lý thuyết và Hệ thống Giao dịch Wyckoff</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Khám phá phương pháp phân tích kỹ thuật được phát triển bởi Richard D. Wyckoff, 
            một trong năm "người khổng lồ" của phân tích kỹ thuật thị trường tài chính.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-slate-500 pt-4">
            <span>Tác giả: Manus AI</span>
            <span>•</span>
            <span>21 tháng 10 năm 2025</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="container py-8">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-blue-600" />
              Giới thiệu
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none">
            <p className="text-slate-700 leading-relaxed">
              Phương pháp Wyckoff, được phát triển bởi <strong>Richard D. Wyckoff (1873-1934)</strong>, 
              một nhà tiên phong trong lĩnh vực phân tích kỹ thuật, là một hệ thống giao dịch toàn diện 
              nhằm mục đích hiểu rõ cấu trúc thị trường và dự đoán các xu hướng giá. Wyckoff được coi là 
              một trong năm "người khổng lồ" của phân tích kỹ thuật, cùng với <strong>Dow, Gann, Elliott và Merrill</strong>. 
              Phương pháp của ông tập trung vào việc phân tích mối quan hệ giữa cung và cầu thông qua hành động giá 
              và khối lượng giao dịch, giúp các nhà giao dịch xác định các cơ hội giao dịch có rủi ro thấp và lợi nhuận cao.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Three Laws */}
      <section className="container py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-slate-900 mb-2">Ba Quy luật Cơ bản của Wyckoff</h3>
            <p className="text-slate-600">Nền tảng của phương pháp phân tích thị trường</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="p-3 bg-blue-100 rounded-lg w-fit mb-2">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Cung và Cầu</CardTitle>
                <CardDescription>Law of Supply and Demand</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-slate-700">
                  Khi cầu vượt cung, giá tăng. Khi cung vượt cầu, giá giảm. 
                  Khi cung và cầu cân bằng, giá đi ngang.
                </p>
                <div className="pt-2 border-t">
                  <p className="text-xs font-medium text-slate-600">Ứng dụng:</p>
                  <p className="text-xs text-slate-600">
                    Phân tích sự mất cân bằng giữa cung và cầu để dự đoán hướng đi tiếp theo của giá.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="p-3 bg-green-100 rounded-lg w-fit mb-2">
                  <Target className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">Nguyên nhân và Kết quả</CardTitle>
                <CardDescription>Law of Cause and Effect</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-slate-700">
                  Mọi "kết quả" (xu hướng giá) đều xuất phát từ một "nguyên nhân" 
                  (giai đoạn tích lũy hoặc phân phối).
                </p>
                <div className="pt-2 border-t">
                  <p className="text-xs font-medium text-slate-600">Ứng dụng:</p>
                  <p className="text-xs text-slate-600">
                    Độ lớn của "nguyên nhân" quyết định độ lớn của "kết quả" (xu hướng giá sau đó).
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="p-3 bg-purple-100 rounded-lg w-fit mb-2">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Nỗ lực và Kết quả</CardTitle>
                <CardDescription>Law of Effort vs. Result</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-slate-700">
                  So sánh "nỗ lực" (khối lượng giao dịch) với "kết quả" (biến động giá).
                </p>
                <div className="pt-2 border-t">
                  <p className="text-xs font-medium text-slate-600">Ứng dụng:</p>
                  <p className="text-xs text-slate-600">
                    Sự phân kỳ giữa khối lượng và giá báo hiệu thay đổi động lực thị trường.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Composite Man */}
      <section className="container py-8">
        <Card className="max-w-4xl mx-auto shadow-lg bg-gradient-to-br from-blue-50 to-slate-50">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-600 rounded-lg">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Khái niệm "Composite Man"</CardTitle>
                <CardDescription className="text-base">Người tổng hợp - Smart Money</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed">
              Wyckoff đã giới thiệu khái niệm <strong>"Composite Man"</strong> (Người tổng hợp) để mô tả một thực thể 
              tưởng tượng đại diện cho các nhà đầu tư lớn, có tổ chức và thông minh (smart money). Bằng cách phân tích 
              hành động của "Composite Man", các nhà giao dịch có thể hiểu được ý định đằng sau các biến động giá và 
              giao dịch hài hòa với họ, thay vì chống lại họ. "Composite Man" mua vào trong giai đoạn tích lũy và 
              bán ra trong giai đoạn phân phối.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Market Cycle */}
      <section className="container py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-slate-900 mb-2">Chu kỳ Thị trường Wyckoff</h3>
            <p className="text-slate-600">Bốn giai đoạn lặp đi lặp lại của thị trường</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="shadow-lg">
              <CardHeader className="bg-green-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">1</div>
                  <CardTitle className="text-xl">Tích lũy (Accumulation)</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Giai đoạn mà "Composite Man" bắt đầu mua vào một tài sản sau một xu hướng giảm dài, 
                  thường trong một phạm vi giá đi ngang (trading range). Các nhà đầu tư lớn hấp thụ lượng cung 
                  từ những người bán hoảng loạn hoặc chán nản.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="bg-blue-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">2</div>
                  <CardTitle className="text-xl">Tăng giá (Markup)</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Sau khi tích lũy đủ, khi lượng cung đã cạn kiệt và lực cầu bắt đầu chiếm ưu thế rõ rệt, 
                  giá phá vỡ khỏi phạm vi tích lũy và bắt đầu một xu hướng tăng mạnh. Các nhà đầu tư nhỏ lẻ 
                  bắt đầu tham gia, đẩy giá lên cao hơn.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="bg-orange-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold">3</div>
                  <CardTitle className="text-xl">Phân phối (Distribution)</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Sau một xu hướng tăng đáng kể, các nhà đầu tư lớn bắt đầu bán ra tài sản một cách khéo léo, 
                  phân phối cổ phiếu cho những người mua mới. Giá đi ngang trong một phạm vi giao dịch khác. 
                  Khối lượng cao nhưng giá không thể tăng thêm.
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader className="bg-red-50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold">4</div>
                  <CardTitle className="text-xl">Giảm giá (Markdown)</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  Sau giai đoạn phân phối, khi lực cầu đã cạn kiệt và lực cung bắt đầu chiếm ưu thế, 
                  giá phá vỡ khỏi phạm vi phân phối và bắt đầu một xu hướng giảm mạnh. Các nhà đầu tư nhỏ lẻ 
                  hoảng loạn bán tháo, đẩy giá xuống thấp hơn.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Five Steps */}
      <section className="container py-8">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
            <CardTitle className="text-2xl flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-blue-600" />
              Năm bước Tiếp cận Thị trường của Wyckoff
            </CardTitle>
            <CardDescription>Quy trình áp dụng phương pháp một cách có hệ thống</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {[
                {
                  step: 1,
                  title: "Xác định xu hướng thị trường",
                  desc: "Phân tích cấu trúc thị trường và xác định xu hướng tổng thể. Đánh giá xem thị trường đang ở giai đoạn nào của chu kỳ Wyckoff."
                },
                {
                  step: 2,
                  title: "Chọn tài sản phù hợp",
                  desc: "Tìm kiếm các tài sản đang trong giai đoạn tích lũy hoặc phân phối và có dấu hiệu mạnh mẽ của Smart Money tham gia."
                },
                {
                  step: 3,
                  title: "Xác định mục tiêu giá",
                  desc: "Sử dụng biểu đồ Điểm và Hình (Point and Figure Chart) để ước tính mục tiêu giá tiềm năng dựa trên nguyên nhân đã hình thành."
                },
                {
                  step: 4,
                  title: "Đánh giá sự sẵn sàng di chuyển",
                  desc: "Phân tích hành động giá và khối lượng (VSA) để tìm kiếm các dấu hiệu xác nhận rằng tài sản đã sẵn sàng bắt đầu xu hướng mới."
                },
                {
                  step: 5,
                  title: "Thời điểm vào lệnh",
                  desc: "Thực hiện giao dịch khi tài sản phá vỡ khỏi phạm vi giao dịch hoặc có các dấu hiệu xác nhận mạnh mẽ, với rủi ro thấp nhất."
                }
              ].map((item) => (
                <div key={item.step} className="flex gap-4 p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Conclusion */}
      <section className="container py-8">
        <Card className="max-w-4xl mx-auto shadow-lg bg-gradient-to-br from-slate-50 to-blue-50">
          <CardHeader>
            <CardTitle className="text-2xl">Kết luận</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed mb-4">
              Phương pháp Wyckoff cung cấp một khuôn khổ phân tích mạnh mẽ và logic để hiểu rõ động lực của thị trường. 
              Bằng cách tập trung vào các nguyên tắc cơ bản về cung cầu, nguyên nhân và kết quả, cũng như nỗ lực và kết quả, 
              các nhà giao dịch có thể cải thiện đáng kể khả năng đọc biểu đồ và đưa ra các quyết định giao dịch sáng suốt.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Mặc dù đòi hỏi sự kiên nhẫn và thực hành, việc nắm vững phương pháp Wyckoff có thể mang lại lợi thế cạnh tranh 
              đáng kể trên thị trường tài chính. Việc kết hợp Wyckoff với các công cụ khác như Volume Profile cũng có thể 
              tăng cường hiệu quả phân tích.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* References */}
      <section className="container py-8 pb-16">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Tài liệu tham khảo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-slate-50">
                <p className="text-sm">
                  <span className="font-semibold">[1]</span> Vietcap. (2025, 10 tháng 1). 
                  <em> Tóm tắt sách: Phương Pháp Wyckoff Hiện Đại - VCSC</em>. 
                  <a 
                    href="https://www.vietcap.com.vn/kien-thuc/tom-tat-sach-phuong-phap-wyckoff-hien-dai-ky-thuat-nhan-dien-xu-huong-thi-truong-tiem-nang" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline ml-1"
                  >
                    Truy cập tại đây
                  </a>
                </p>
              </div>
              <div className="p-3 rounded-lg bg-slate-50">
                <p className="text-sm">
                  <span className="font-semibold">[2]</span> Nguyễn Hữu Đức Trader. (2023, 7 tháng 8). 
                  <em> Phương Pháp Wyckoff từ A đến Z</em>. 
                  <a 
                    href="https://nguyenhuuduc.vn/phuong-phap-wyckoff-tu-a-den-z/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline ml-1"
                  >
                    Truy cập tại đây
                  </a>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/80 backdrop-blur-sm">
        <div className="container py-8">
          <div className="text-center text-sm text-slate-600">
            <p>© 2025 Manus AI. Tài liệu nghiên cứu về Phương pháp Wyckoff.</p>
            <p className="mt-2">Được tạo bởi Manus AI - Hệ thống AI tự động hóa nghiên cứu và phát triển.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

