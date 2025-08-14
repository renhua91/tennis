import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Play, TrendingUp, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import VideoPlayer from "@/components/video-player";
import AnalysisChart from "@/components/analysis-chart";
import CourtHeatmap from "@/components/court-heatmap";
import { mockAnalysisReport, proPlayerAverages } from "@/lib/mock-data";

export default function Analysis() {
  const [, navigate] = useLocation();

  // In a real app, this would fetch the latest analysis report
  const { data: analysisReport, isLoading } = useQuery({
    queryKey: ['/api/analysis/default-user'],
    enabled: false, // Disable API call, use mock data
  });

  const report = analysisReport?.[0] || mockAnalysisReport;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="loading-skeleton w-16 h-16 rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20 safe-area-top">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-4 safe-area-top">
        <div className="flex items-center space-x-3 max-w-sm mx-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-xl font-bold font-display">技术分析报告</h1>
        </div>
      </div>

      <div className="px-4 py-6 max-w-sm mx-auto space-y-6">
        {/* Video Section */}
        <Card className="nike-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">训练视频</h2>
              <span className="text-sm text-success-green font-semibold">已分析</span>
            </div>
            <VideoPlayer className="rounded-xl overflow-hidden" />
          </CardContent>
        </Card>

        {/* Analysis Tabs */}
        <Tabs defaultValue="stroke" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100">
            <TabsTrigger value="stroke" className="text-xs">击球分析</TabsTrigger>
            <TabsTrigger value="movement" className="text-xs">步法评估</TabsTrigger>
            <TabsTrigger value="tactics" className="text-xs">战术分布</TabsTrigger>
          </TabsList>

          {/* Stroke Analysis */}
          <TabsContent value="stroke" className="space-y-4 mt-6">
            <Card className="nike-card">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Zap className="w-5 h-5 text-nike-orange mr-2" />
                  击球动作分析
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <AnalysisChart
                  title="挥拍速度对比"
                  data={{
                    forehandSpeed: report.forehandSpeed,
                    backhandSpeed: report.backhandSpeed,
                  }}
                />
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="metric-card">
                    <div className="text-2xl font-bold text-success-green">
                      {Math.round(report.consistency || 0)}%
                    </div>
                    <div className="text-xs text-gray-600">击球稳定性</div>
                  </div>
                  <div className="metric-card">
                    <div className="text-2xl font-bold text-warning-orange">
                      {Math.round(report.accuracy || 0)}%
                    </div>
                    <div className="text-xs text-gray-600">落点精准度</div>
                  </div>
                </div>

                {/* Technical Details */}
                <div className="space-y-3">
                  <h4 className="font-semibold">技术细节</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">拍面角度:</span>
                      <span className="ml-2 font-semibold">{Math.round(report.racketAngle || 0)}°</span>
                    </div>
                    <div>
                      <span className="text-gray-600">击球点高度:</span>
                      <span className="ml-2 font-semibold">{Math.round(report.ballContactHeight || 0)}cm</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Movement Analysis */}
          <TabsContent value="movement" className="space-y-4 mt-6">
            <Card className="nike-card">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <TrendingUp className="w-5 h-5 text-electric-blue mr-2" />
                  步法与站位评估
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <CourtHeatmap
                  positions={report.movementData?.positions || []}
                />
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="metric-card">
                    <div className="text-lg font-bold text-electric-blue">
                      {report.reactionTime?.toFixed(2)}s
                    </div>
                    <div className="text-xs text-gray-600">平均反应时间</div>
                  </div>
                  <div className="metric-card">
                    <div className="text-lg font-bold text-success-green">
                      {Math.round(report.courtCoverage || 0)}%
                    </div>
                    <div className="text-xs text-gray-600">场地覆盖率</div>
                  </div>
                </div>

                {/* Movement Comparison */}
                <div className="space-y-3">
                  <h4 className="font-semibold">与职业球员对比</h4>
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>反应时间</span>
                        <span>{report.reactionTime?.toFixed(2)}s / {proPlayerAverages.reactionTime}s</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-electric-blue h-2 rounded-full"
                          style={{
                            width: `${Math.min(((report.reactionTime || 1) / proPlayerAverages.reactionTime) * 100, 100)}%`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tactical Analysis */}
          <TabsContent value="tactics" className="space-y-4 mt-6">
            <Card className="nike-card">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Target className="w-5 h-5 text-success-green mr-2" />
                  战术与击球分布
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Attack vs Defense Ratio */}
                <div>
                  <div className="text-sm text-gray-600 mb-3">进攻/防守比例</div>
                  <div className="flex rounded-full bg-gray-200 h-3 overflow-hidden">
                    <div
                      className="bg-nike-orange h-full"
                      style={{ width: `${report.attackDefenseRatio}%` }}
                    />
                    <div
                      className="bg-electric-blue h-full"
                      style={{ width: `${100 - (report.attackDefenseRatio || 0)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mt-2">
                    <span className="text-nike-orange">
                      进攻 {Math.round(report.attackDefenseRatio || 0)}%
                    </span>
                    <span className="text-electric-blue">
                      防守 {100 - Math.round(report.attackDefenseRatio || 0)}%
                    </span>
                  </div>
                </div>

                {/* Rally Statistics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="metric-card">
                    <div className="text-lg font-bold">
                      {report.averageRallyLength?.toFixed(1)}
                    </div>
                    <div className="text-xs text-gray-600">平均回合长度</div>
                  </div>
                  <div className="metric-card">
                    <div className="text-lg font-bold text-success-green">
                      {report.winners}
                    </div>
                    <div className="text-xs text-gray-600">制胜分</div>
                  </div>
                </div>

                {/* Shot Distribution */}
                <div>
                  <h4 className="font-semibold mb-3">击球分布</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm font-medium mb-2">正手</div>
                      <div className="space-y-1">
                        {Object.entries(report.shotDistribution?.forehand || {}).map(([shot, percentage]) => (
                          <div key={shot} className="flex justify-between text-xs">
                            <span className="capitalize">
                              {shot === 'crosscourt' ? '斜线球' : 
                               shot === 'downtheline' ? '直线球' : '短角度球'}
                            </span>
                            <span>{percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium mb-2">反手</div>
                      <div className="space-y-1">
                        {Object.entries(report.shotDistribution?.backhand || {}).map(([shot, percentage]) => (
                          <div key={shot} className="flex justify-between text-xs">
                            <span className="capitalize">
                              {shot === 'crosscourt' ? '斜线球' : 
                               shot === 'downtheline' ? '直线球' : '短角度球'}
                            </span>
                            <span>{percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Improvement Suggestions */}
        <Card className="nike-card bg-black text-white">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <div className="w-6 h-6 bg-nike-orange rounded mr-3 flex items-center justify-center">
                <span className="text-black text-sm">💡</span>
              </div>
              个性化改进建议
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {report.suggestions?.map((suggestion: any, index: number) => (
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
            )) || []}
            
            <Button 
              onClick={() => navigate('/progress')}
              className="w-full bg-nike-orange text-black font-bold py-3 rounded-xl mt-6 hover:bg-orange-400"
            >
              查看训练计划
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
