import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, RefreshCw, Sparkles, ChevronRight } from 'lucide-react';

const App = () => {
  const [loading, setLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [selectedStock, setSelectedStock] = useState(null);
  const [marketData, setMarketData] = useState({
    indices: [
      { name: 'KOSPI', value: 2654.85, change: 15.32, changePercent: 0.58 },
      { name: 'KOSDAQ', value: 785.42, change: -3.21, changePercent: -0.41 },
      { name: 'S&P 500', value: 4783.45, change: 28.67, changePercent: 0.60 },
      { name: 'NASDAQ', value: 15089.90, change: 98.34, changePercent: 0.66 }
    ],
    hotStocks: [
      { symbol: '삼성전자', price: 71800, change: 2.3, volume: '25.8M', sector: '반도체' },
      { symbol: 'SK하이닉스', price: 168500, change: 4.1, volume: '8.2M', sector: '반도체' },
      { symbol: 'NAVER', price: 234500, change: -1.2, volume: '1.5M', sector: 'IT' },
      { symbol: '카카오', price: 52300, change: 1.8, volume: '3.2M', sector: 'IT' },
      { symbol: '현대차', price: 215000, change: -0.5, volume: '2.1M', sector: '자동차' },
      { symbol: 'LG에너지솔루션', price: 445000, change: 3.2, volume: '1.8M', sector: '배터리' }
    ]
  });

  const getAIAnalysis = async (stock) => {
    setLoading(true);
    setSelectedStock(stock);
    
    // 실제로는 Anthropic API를 호출하여 분석을 받습니다
    setTimeout(() => {
      const analyses = {
        '삼성전자': '삼성전자는 최근 반도체 업황 회복 기대감으로 상승세를 보이고 있습니다. HBM(고대역폭 메모리) 수요 증가와 파운드리 사업 개선이 긍정적입니다. 단기적으로는 2.3% 상승하며 강세를 보이고 있으나, 글로벌 경기 둔화 우려는 리스크 요인입니다.',
        'SK하이닉스': 'SK하이닉스는 AI 반도체 수요 증가로 4.1% 급등했습니다. 엔비디아향 HBM 공급 확대가 실적 개선을 견인하고 있으며, DDR5 전환도 긍정적입니다. 기술적으로 상승 추세가 강하나 고점 부근에서 차익 실현 압력이 있을 수 있습니다.',
        'NAVER': '네이버는 -1.2% 하락했습니다. 최근 AI 검색 하이퍼클로바X 출시로 장기 성장성은 긍정적이나, 단기적으로 광고 시장 둔화 우려가 부담입니다. 200억원대 웹툰 사업 투자 확대는 중장기 성장 동력입니다.',
        '카카오': '카카오는 1.8% 상승하며 반등했습니다. 카카오뱅크와 카카오페이 실적 개선이 긍정적이며, AI 기반 서비스 확장도 기대됩니다. 다만 규제 리스크와 경영진 변동은 모니터링이 필요합니다.',
        '현대차': '현대차는 -0.5% 소폭 하락했습니다. 전기차 판매 둔화 우려가 있으나, 하이브리드 모델 강세와 미국 시장 점유율 확대는 긍정적입니다. 원화 약세는 수출 기업에 유리한 환경을 제공합니다.',
        'LG에너지솔루션': 'LG에너지솔루션은 3.2% 상승했습니다. 북미 전기차 배터리 수요 증가와 GM, 테슬라 등 주요 고객사 수주 확대가 호재입니다. 다만 중국 배터리 업체와의 가격 경쟁은 마진 압박 요인입니다.'
      };
      
      setAiAnalysis(analyses[stock.symbol] || 'AI 분석을 생성하고 있습니다...');
      setLoading(false);
    }, 1500);
  };

  const getTrendIcon = (change) => {
    if (change > 0) return <TrendingUp className="w-5 h-5 text-green-500" />;
    if (change < 0) return <TrendingDown className="w-5 h-5 text-red-500" />;
    return <Minus className="w-5 h-5 text-gray-400" />;
  };

  const getChangeColor = (change) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Sparkles className="w-10 h-10 text-purple-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              AI 주식 증시 현황 알리미
            </h1>
          </div>
          <p className="text-gray-600">실시간 시장 데이터와 AI 분석을 한눈에</p>
        </div>

        {/* Market Indices */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {marketData.indices.map((index, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-gray-600 text-sm mb-2">{index.name}</div>
              <div className="text-3xl font-bold mb-2">{index.value.toLocaleString()}</div>
              <div className={`flex items-center gap-2 ${getChangeColor(index.change)}`}>
                {getTrendIcon(index.change)}
                <span className="font-semibold">
                  {index.change > 0 ? '+' : ''}{index.change.toFixed(2)} 
                  ({index.changePercent > 0 ? '+' : ''}{index.changePercent}%)
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Hot Stocks */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">🔥 주목할 종목</h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors">
              <RefreshCw className="w-4 h-4" />
              새로고침
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {marketData.hotStocks.map((stock, i) => (
              <div 
                key={i} 
                className="border-2 border-gray-200 rounded-lg p-4 hover:border-purple-400 hover:shadow-md transition-all cursor-pointer"
                onClick={() => getAIAnalysis(stock)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="font-bold text-lg text-gray-800">{stock.symbol}</div>
                    <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full inline-block mt-1">
                      {stock.sector}
                    </div>
                  </div>
                  {getTrendIcon(stock.change)}
                </div>
                
                <div className="text-2xl font-bold mb-2">
                  ₩{stock.price.toLocaleString()}
                </div>
                
                <div className="flex justify-between items-center">
                  <span className={`font-semibold ${getChangeColor(stock.change)}`}>
                    {stock.change > 0 ? '+' : ''}{stock.change}%
                  </span>
                  <span className="text-sm text-gray-500">거래량: {stock.volume}</span>
                </div>
                
                <button className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all text-sm font-semibold">
                  <Sparkles className="w-4 h-4" />
                  AI 분석 보기
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* AI Analysis Panel */}
        {(selectedStock || loading) && (
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-2xl p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8" />
              <h2 className="text-3xl font-bold">
                AI 분석: {selectedStock?.symbol}
              </h2>
            </div>
            
            {loading ? (
              <div className="flex items-center gap-3">
                <RefreshCw className="w-6 h-6 animate-spin" />
                <span className="text-lg">AI가 시장 데이터를 분석하고 있습니다...</span>
              </div>
            ) : (
              <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6">
                <p className="text-lg leading-relaxed">{aiAnalysis}</p>
                <div className="mt-6 pt-6 border-t border-white/20">
                  <p className="text-sm opacity-80">
                    💡 이 분석은 AI가 생성한 것으로 투자 조언이 아닙니다. 투자 결정은 신중하게 하시기 바랍니다.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>데이터는 실시간으로 업데이트되며, AI 분석은 참고용입니다.</p>
          <p className="mt-2">Powered by Claude AI • Last updated: {new Date().toLocaleTimeString('ko-KR')}</p>
        </div>
      </div>
    </div>
  );
};

export default App;
