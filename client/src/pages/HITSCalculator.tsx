import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, RotateCcw, Download } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

interface SignalState {
  wyckoff: boolean;
  dow: boolean;
  elliott: boolean;
  gann: boolean;
  merrill: boolean;
}

interface TradeSetup {
  marketCondition: string;
  entryPrice: number;
  stopLoss: number;
  takeProfit1: number;
  takeProfit2: number;
  takeProfit3: number;
  accountSize: number;
  riskPercent: number;
}

export default function HITSCalculator() {
  const [signals, setSignals] = useState<SignalState>({
    wyckoff: false,
    dow: false,
    elliott: false,
    gann: false,
    merrill: false,
  });

  const [tradeSetup, setTradeSetup] = useState<TradeSetup>({
    marketCondition: "uptrend",
    entryPrice: 100,
    stopLoss: 95,
    takeProfit1: 110,
    takeProfit2: 120,
    takeProfit3: 130,
    accountSize: 100000,
    riskPercent: 1,
  });

  const [history, setHistory] = useState<any[]>([]);

  // Calculate Signal Score
  const calculateSignalScore = () => {
    const weights = {
      wyckoff: 2.0,
      dow: 1.5,
      elliott: 1.0,
      gann: 1.5,
      merrill: 1.5,
    };

    const score =
      (signals.wyckoff ? 1 : 0) * weights.wyckoff +
      (signals.dow ? 1 : 0) * weights.dow +
      (signals.elliott ? 1 : 0) * weights.elliott +
      (signals.gann ? 1 : 0) * weights.gann +
      (signals.merrill ? 1 : 0) * weights.merrill;

    return score;
  };

  // Get Signal Level
  const getSignalLevel = (score: number) => {
    if (score < 2.0) return { level: "Cấp 1 (Yếu)", color: "bg-gray-100 dark:bg-gray-800", textColor: "text-gray-700 dark:text-gray-300", badge: "secondary" };
    if (score < 4.0) return { level: "Cấp 2 (Trung bình)", color: "bg-blue-100 dark:bg-blue-900", textColor: "text-blue-700 dark:text-blue-300", badge: "default" };
    if (score < 6.0) return { level: "Cấp 3 (Mạnh)", color: "bg-green-100 dark:bg-green-900", textColor: "text-green-700 dark:text-green-300", badge: "default" };
    return { level: "Cấp 4 (Rất mạnh)", color: "bg-purple-100 dark:bg-purple-900", textColor: "text-purple-700 dark:text-purple-300", badge: "default" };
  };

  // Calculate Position Size
  const calculatePositionSize = () => {
    const riskAmount = tradeSetup.accountSize * (tradeSetup.riskPercent / 100);
    const stopLossDistance = Math.abs(tradeSetup.entryPrice - tradeSetup.stopLoss);
    const stopLossPercent = (stopLossDistance / tradeSetup.entryPrice) * 100;
    const positionSize = riskAmount / stopLossPercent * 100;
    return positionSize;
  };

  // Calculate Risk-Reward Ratio
  const calculateRiskReward = () => {
    const risk = Math.abs(tradeSetup.entryPrice - tradeSetup.stopLoss);
    const reward = Math.abs(tradeSetup.takeProfit2 - tradeSetup.entryPrice);
    return (reward / risk).toFixed(2);
  };

  // Toggle Signal
  const toggleSignal = (method: keyof SignalState) => {
    setSignals(prev => ({
      ...prev,
      [method]: !prev[method]
    }));
  };

  // Reset All
  const resetAll = () => {
    setSignals({
      wyckoff: false,
      dow: false,
      elliott: false,
      gann: false,
      merrill: false,
    });
  };

  // Save to History
  const saveToHistory = () => {
    const score = calculateSignalScore();
    const signalLevel = getSignalLevel(score);
    const positionSize = calculatePositionSize();
    const riskReward = calculateRiskReward();

    const entry = {
      timestamp: new Date().toLocaleString("vi-VN"),
      signals,
      score,
      signalLevel: signalLevel.level,
      marketCondition: tradeSetup.marketCondition,
      entryPrice: tradeSetup.entryPrice,
      stopLoss: tradeSetup.stopLoss,
      takeProfit: tradeSetup.takeProfit2,
      positionSize: positionSize.toFixed(2),
      riskReward,
    };

    setHistory([entry, ...history]);
  };

  // Export History as CSV
  const exportHistory = () => {
    if (history.length === 0) {
      alert("Không có dữ liệu để xuất!");
      return;
    }

    const csv = [
      ["Thời gian", "Wyckoff", "Dow", "Elliott", "Gann", "Merrill", "Signal Score", "Cấp độ", "Điều kiện Thị trường", "Entry", "SL", "TP", "Position Size", "R:R"],
      ...history.map(h => [
        h.timestamp,
        h.signals.wyckoff ? "✓" : "",
        h.signals.dow ? "✓" : "",
        h.signals.elliott ? "✓" : "",
        h.signals.gann ? "✓" : "",
        h.signals.merrill ? "✓" : "",
        h.score.toFixed(2),
        h.signalLevel,
        h.marketCondition,
        h.entryPrice,
        h.stopLoss,
        h.takeProfit,
        h.positionSize,
        h.riskReward,
      ])
    ];

    const csvContent = csv.map(row => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `HITS_Analysis_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const score = calculateSignalScore();
  const signalLevel = getSignalLevel(score);
  const positionSize = calculatePositionSize();
  const riskReward = calculateRiskReward();
  const confirmationCount = Object.values(signals).filter(Boolean).length;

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
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">HITS Calculator</h1>
              <p className="text-slate-600 dark:text-slate-400">Công cụ tương tác để nghiên cứu Harmonic Integrated Trading System</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Signal Input */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>Tín hiệu Phương pháp</CardTitle>
                <CardDescription>Chọn các phương pháp xác nhận</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { key: "wyckoff" as const, label: "Wyckoff", weight: "2.0x" },
                  { key: "dow" as const, label: "Dow Theory", weight: "1.5x" },
                  { key: "elliott" as const, label: "Elliott Wave", weight: "1.0x" },
                  { key: "gann" as const, label: "Gann Theory", weight: "1.5x" },
                  { key: "merrill" as const, label: "Merrill Analysis", weight: "1.5x" },
                ].map(method => (
                  <button
                    key={method.key}
                    onClick={() => toggleSignal(method.key)}
                    className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                      signals[method.key]
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{method.label}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">Trọng số: {method.weight}</p>
                      </div>
                      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                        signals[method.key]
                          ? "border-blue-500 bg-blue-500"
                          : "border-slate-300 dark:border-slate-600"
                      }`}>
                        {signals[method.key] && <span className="text-white font-bold">✓</span>}
                      </div>
                    </div>
                  </button>
                ))}

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    Xác nhận: <span className="font-bold text-slate-900 dark:text-white">{confirmationCount}/5</span>
                  </p>
                  <Button
                    onClick={resetAll}
                    variant="outline"
                    className="w-full"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Đặt lại
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Market Condition */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-base">Điều kiện Thị trường</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { value: "uptrend", label: "📈 Xu hướng Tăng" },
                  { value: "downtrend", label: "📉 Xu hướng Giảm" },
                  { value: "sideways", label: "↔️ Thị trường Ngang" },
                ].map(condition => (
                  <button
                    key={condition.value}
                    onClick={() => setTradeSetup({ ...tradeSetup, marketCondition: condition.value })}
                    className={`w-full p-2 rounded text-sm transition-all ${
                      tradeSetup.marketCondition === condition.value
                        ? "bg-blue-500 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
                    }`}
                  >
                    {condition.label}
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Middle Column: Trade Setup */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>Thiết lập Giao dịch</CardTitle>
                <CardDescription>Nhập các thông số giao dịch</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: "Entry Price", key: "entryPrice", min: 0, step: 0.01 },
                  { label: "Stop Loss", key: "stopLoss", min: 0, step: 0.01 },
                  { label: "Take Profit 1", key: "takeProfit1", min: 0, step: 0.01 },
                  { label: "Take Profit 2", key: "takeProfit2", min: 0, step: 0.01 },
                  { label: "Take Profit 3", key: "takeProfit3", min: 0, step: 0.01 },
                ].map(field => (
                  <div key={field.key}>
                    <label className="text-sm font-semibold text-slate-900 dark:text-white">{field.label}</label>
                    <input
                      type="number"
                      min={field.min}
                      step={field.step}
                      value={tradeSetup[field.key as keyof TradeSetup]}
                      onChange={(e) => setTradeSetup({
                        ...tradeSetup,
                        [field.key]: parseFloat(e.target.value)
                      })}
                      className="w-full mt-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>Quản lý Rủi ro</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-slate-900 dark:text-white">Kích thước Tài khoản (USD)</label>
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    value={tradeSetup.accountSize}
                    onChange={(e) => setTradeSetup({
                      ...tradeSetup,
                      accountSize: parseFloat(e.target.value)
                    })}
                    className="w-full mt-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-900 dark:text-white">Rủi ro trên Giao dịch (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    value={tradeSetup.riskPercent}
                    onChange={(e) => setTradeSetup({
                      ...tradeSetup,
                      riskPercent: parseFloat(e.target.value)
                    })}
                    className="w-full mt-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-1 space-y-6">
            {/* Signal Score */}
            <Card className={`border-2 ${signalLevel.color}`}>
              <CardHeader>
                <CardTitle className={signalLevel.textColor}>Signal Score</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className={`text-5xl font-bold ${signalLevel.textColor}`}>{score.toFixed(2)}</p>
                  <p className={`text-sm mt-2 ${signalLevel.textColor}`}>{signalLevel.level}</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-slate-300 dark:border-slate-600">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Xác suất Thành công:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {score < 2.0 ? "40-50%" : score < 4.0 ? "60-70%" : score < 6.0 ? "75-85%" : "85-95%"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Kích thước Giao dịch:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {score < 2.0 ? "0%" : score < 4.0 ? "50%" : score < 6.0 ? "100%" : "150%"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Position Sizing */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-base">Position Sizing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Rủi ro Tuyệt đối:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      ${(tradeSetup.accountSize * (tradeSetup.riskPercent / 100)).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Khoảng cách SL:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {Math.abs(tradeSetup.entryPrice - tradeSetup.stopLoss).toFixed(2)} ({((Math.abs(tradeSetup.entryPrice - tradeSetup.stopLoss) / tradeSetup.entryPrice) * 100).toFixed(2)}%)
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-2">
                    <span className="text-slate-600 dark:text-slate-400">Position Size:</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {positionSize.toFixed(0)} units
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Risk-Reward */}
            <Card className={`border-2 ${parseFloat(riskReward) >= 2 ? "border-green-500" : "border-orange-500"}`}>
              <CardHeader>
                <CardTitle className="text-base">Risk-Reward Ratio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`text-4xl font-bold text-center ${parseFloat(riskReward) >= 2 ? "text-green-600 dark:text-green-400" : "text-orange-600 dark:text-orange-400"}`}>
                  1:{riskReward}
                </p>
                <p className="text-xs text-center text-slate-600 dark:text-slate-400 mt-2">
                  {parseFloat(riskReward) >= 2 ? "✅ Đạt tiêu chuẩn" : "⚠️ Dưới tiêu chuẩn (1:2)"}
                </p>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                onClick={saveToHistory}
                className="w-full bg-blue-500 hover:bg-blue-600"
              >
                💾 Lưu vào Lịch sử
              </Button>
              <Button
                onClick={exportHistory}
                variant="outline"
                className="w-full"
              >
                <Download className="w-4 h-4 mr-2" />
                Xuất CSV
              </Button>
            </div>
          </div>
        </div>

        {/* History */}
        {history.length > 0 && (
          <Card className="mt-12 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle>Lịch sử Phân tích</CardTitle>
              <CardDescription>{history.length} mục</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-2 px-3 font-semibold">Thời gian</th>
                      <th className="text-center py-2 px-3 font-semibold">Wyckoff</th>
                      <th className="text-center py-2 px-3 font-semibold">Dow</th>
                      <th className="text-center py-2 px-3 font-semibold">Elliott</th>
                      <th className="text-center py-2 px-3 font-semibold">Gann</th>
                      <th className="text-center py-2 px-3 font-semibold">Merrill</th>
                      <th className="text-center py-2 px-3 font-semibold">Score</th>
                      <th className="text-left py-2 px-3 font-semibold">Cấp độ</th>
                      <th className="text-right py-2 px-3 font-semibold">R:R</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((entry, idx) => (
                      <tr key={idx} className="border-b border-slate-200 dark:border-slate-700">
                        <td className="py-2 px-3 text-xs">{entry.timestamp}</td>
                        <td className="text-center py-2 px-3">{entry.signals.wyckoff ? "✓" : ""}</td>
                        <td className="text-center py-2 px-3">{entry.signals.dow ? "✓" : ""}</td>
                        <td className="text-center py-2 px-3">{entry.signals.elliott ? "✓" : ""}</td>
                        <td className="text-center py-2 px-3">{entry.signals.gann ? "✓" : ""}</td>
                        <td className="text-center py-2 px-3">{entry.signals.merrill ? "✓" : ""}</td>
                        <td className="text-center py-2 px-3 font-bold">{entry.score.toFixed(2)}</td>
                        <td className="py-2 px-3">
                          <Badge variant="outline" className="text-xs">{entry.signalLevel}</Badge>
                        </td>
                        <td className="text-right py-2 px-3 font-semibold">1:{entry.riskReward}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-slate-600 dark:text-slate-400">
            <p>© 2025 HITS - Harmonic Integrated Trading System</p>
            <p className="mt-2">Công cụ Tương tác để Nghiên cứu Framework</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

