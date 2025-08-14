import { useQuery } from "@tanstack/react-query";
import { Clock, Target, TrendingUp, Video, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import VideoPlayer from "@/components/video-player";
import AnalysisChart from "@/components/analysis-chart";
import { mockStats, mockAnalysisReport } from "@/lib/mock-data";

export default function Home() {
  const [, navigate] = useLocation();

  // In a real app, this would fetch from the API
  const { data: stats, isLoading } = useQuery({
    queryKey: ['/api/stats/default-user'],
    enabled: false, // Disable API call, use mock data
  });

  const statsData = stats || mockStats;

  return (
    <div className="min-h-screen pb-20 safe-area-top">
      {/* Header */}
      <nav className="sticky top-0 z-40 bg-black text-white px-4 py-4 safe-area-top">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-nike-orange rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-sm">🎾</span>
            </div>
            <h1 className="text-lg font-bold">TennisAI Coach</h1>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800">
            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">👤</span>
            </div>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 nike-curve bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1545558014-8692077e9b5c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600')`
          }}
        />
        <div className="absolute inset-0 hero-gradient nike-curve" />
        
        <div className="relative z-10 px-4 py-16 text-white">
          <div className="max-w-sm mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4 animate-fade-in font-display">
              用AI提升<br/>
              <span className="text-nike-orange">球技水平</span>
            </h2>
            <p className="text-lg mb-8 opacity-90 animate-slide-up">
              专业报告驱动的网球技术分析
            </p>
            
            <Button 
              onClick={() => navigate('/upload')}
              className="nike-button animate-slide-up flex items-center justify-center mx-auto space-x-3"
            >
              <Video className="w-5 h-5" />
              <span>上传训练视频</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="px-4 py-6 -mt-8 relative z-20">
        <div className="max-w-sm mx-auto">
          <Card className="nike-card">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-center mb-4">今日训练概览</h3>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-electric-blue rounded-full flex items-center justify-center mx-auto mb-2">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold">{statsData.trainingTime}</div>
                  <div className="text-xs text-gray-600">分钟</div>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-success-green rounded-full flex items-center justify-center mx-auto mb-2">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold">{statsData.accuracy}</div>
                  <div className="text-xs text-gray-600">%准确率</div>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-nike-orange rounded-full flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold">+{statsData.improvement}</div>
                  <div className="text-xs text-gray-600">分提升</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="px-4 space-y-6 max-w-sm mx-auto">
        {/* Recent Analysis Results */}
        <Card className="nike-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">最新分析结果</h3>
              <span className="text-sm text-success-green font-semibold">已完成</span>
            </div>
            
            <VideoPlayer className="rounded-xl overflow-hidden mb-4" />
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="metric-card">
                <div className="text-sm text-gray-600">正手速度</div>
                <div className="text-lg font-bold text-nike-orange">
                  {statsData.avgForehandSpeed} km/h
                </div>
              </div>
              <div className="metric-card">
                <div className="text-sm text-gray-600">反手速度</div>
                <div className="text-lg font-bold text-electric-blue">
                  {statsData.avgBackhandSpeed} km/h
                </div>
              </div>
            </div>
            
            <Button 
              onClick={() => navigate('/analysis')}
              className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800"
            >
              查看完整报告
            </Button>
          </CardContent>
        </Card>

        {/* Stroke Analysis Card */}
        <Card className="nike-card">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <div className="w-6 h-6 bg-nike-orange rounded mr-3 flex items-center justify-center">
                <span className="text-white text-sm">📊</span>
              </div>
              击球动作分析
            </h3>
            
            <AnalysisChart
              title="挥拍速度对比"
              data={{
                forehandSpeed: statsData.avgForehandSpeed,
                backhandSpeed: statsData.avgBackhandSpeed,
              }}
              className="mb-6"
            />
            
            <div className="grid grid-cols-2 gap-3">
              <div className="metric-card">
                <div className="text-2xl font-bold text-success-green">{statsData.consistency}%</div>
                <div className="text-xs text-gray-600">击球稳定性</div>
              </div>
              <div className="metric-card">
                <div className="text-2xl font-bold text-warning-orange">{statsData.accuracy}%</div>
                <div className="text-xs text-gray-600">落点精准度</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Improvement Suggestions */}
        <Card className="nike-card bg-black text-white">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <div className="w-6 h-6 bg-nike-orange rounded mr-3 flex items-center justify-center">
                <span className="text-black text-sm">💡</span>
              </div>
              个性化改进建议
            </h3>
            
            <div className="space-y-4">
              {mockAnalysisReport.suggestions.map((suggestion, index) => (
                <div key={index} className="suggestion-item">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    suggestion.priority === 'high' ? 'bg-nike-orange' :
                    suggestion.priority === 'medium' ? 'bg-electric-blue' : 'bg-success-green'
                  }`} />
                  <div>
                    <h4 className="font-semibold mb-1">{suggestion.title}</h4>
                    <p className="text-sm text-gray-300">{suggestion.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button 
              onClick={() => navigate('/analysis')}
              className="w-full bg-nike-orange text-black font-bold py-3 rounded-xl mt-6 hover:bg-orange-400"
            >
              生成训练计划
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
