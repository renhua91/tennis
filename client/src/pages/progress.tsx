import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Award, Target, TrendingUp, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import ProgressChart from "@/components/progress-chart";
import { mockProgressData, mockAnalysisReport } from "@/lib/mock-data";

export default function Progress() {
  const [, navigate] = useLocation();

  // In a real app, this would fetch progress data from the API
  const { data: progressData, isLoading } = useQuery({
    queryKey: ['/api/progress/default-user'],
    enabled: false, // Disable API call, use mock data
  });

  const progress = progressData || mockProgressData;
  const latestProgress = progress[0];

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
          <h1 className="text-xl font-bold font-display">进步跟踪</h1>
        </div>
      </div>

      <div className="px-4 py-6 max-w-sm mx-auto space-y-6">
        {/* Overall Progress */}
        <Card className="nike-card">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <TrendingUp className="w-5 h-5 text-success-green mr-2" />
              综合评分
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-success-green mb-2">
                {Math.round(latestProgress.overallScore)}
              </div>
              <p className="text-sm text-gray-600">当前技术水平</p>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="text-lg font-bold text-nike-orange">
                  {Math.round(latestProgress.technicalScore || 0)}
                </div>
                <div className="text-xs text-gray-600">技术</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-electric-blue">
                  {Math.round(latestProgress.tacticalScore || 0)}
                </div>
                <div className="text-xs text-gray-600">战术</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-success-green">
                  {Math.round(latestProgress.fitnessScore || 0)}
                </div>
                <div className="text-xs text-gray-600">体能</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Chart */}
        <Card className="nike-card">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Calendar className="w-5 h-5 text-electric-blue mr-2" />
              本周表现
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressChart data={progress} />
          </CardContent>
        </Card>

        {/* Achievement Badges */}
        <Card className="nike-card">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Award className="w-5 h-5 text-warning-orange mr-2" />
              成就徽章
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-warning-orange rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs text-gray-600 font-semibold">连续7天</div>
                <Badge variant="outline" className="text-xs mt-1">坚持训练</Badge>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-success-green rounded-full flex items-center justify-center mx-auto mb-2">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs text-gray-600 font-semibold">精准击球</div>
                <Badge variant="outline" className="text-xs mt-1">准确率85%+</Badge>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-electric-blue rounded-full flex items-center justify-center mx-auto mb-2">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="text-xs text-gray-600 font-semibold">技术提升</div>
                <Badge variant="outline" className="text-xs mt-1">本周+12分</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Training Plan */}
        <Card className="nike-card bg-black text-white">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <div className="w-6 h-6 bg-nike-orange rounded mr-3 flex items-center justify-center">
                <span className="text-black text-sm">📅</span>
              </div>
              本周训练计划
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockAnalysisReport.trainingPlan?.weekly.map((session: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                <div>
                  <div className="font-semibold">{session.day}</div>
                  <div className="text-sm text-gray-300">{session.focus}</div>
                </div>
                <div className="text-nike-orange font-semibold">
                  {session.duration}分钟
                </div>
              </div>
            ))}
            
            <Button 
              onClick={() => navigate('/upload')}
              className="w-full bg-nike-orange text-black font-bold py-3 rounded-xl mt-6 hover:bg-orange-400"
            >
              开始今日训练
            </Button>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card className="nike-card">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Target className="w-5 h-5 text-nike-orange mr-2" />
              本周目标
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-semibold">提升反手速度</div>
                <div className="text-sm text-gray-600">目标: 100+ km/h</div>
              </div>
              <div className="text-nike-orange font-semibold">75%</div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-semibold">场地覆盖训练</div>
                <div className="text-sm text-gray-600">目标: 85%+ 覆盖率</div>
              </div>
              <div className="text-electric-blue font-semibold">82%</div>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-semibold">击球稳定性</div>
                <div className="text-sm text-gray-600">目标: 90%+ 稳定性</div>
              </div>
              <div className="text-success-green font-semibold">87%</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
