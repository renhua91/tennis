import { useEffect, useState } from "react";

interface ProgressData {
  date: Date;
  overallScore: number;
  technicalScore?: number;
  tacticalScore?: number;
  fitnessScore?: number;
}

interface ProgressChartProps {
  data: ProgressData[];
  title?: string;
  className?: string;
}

export default function ProgressChart({ data, title = "本周技术评分", className = "" }: ProgressChartProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const maxScore = Math.max(...data.map(d => d.overallScore));
  const days = ["一", "二", "三", "四", "五", "六", "日"];
  
  // Get last 7 days of data
  const recentData = data.slice(-7).reverse();
  
  return (
    <div className={`${className}`}>
      <div className="text-sm text-gray-600 mb-3">{title}</div>
      
      <div className="grid grid-cols-7 gap-1 h-24 items-end">
        {recentData.map((item, index) => {
          const heightPercent = (item.overallScore / maxScore) * 100;
          const isToday = index === recentData.length - 1;
          
          return (
            <div key={index} className="flex flex-col justify-end items-center">
              <div
                className={`w-full rounded-t transition-all duration-1000 ease-out ${
                  isToday ? 'bg-success-green' : 'bg-nike-orange'
                }`}
                style={{
                  height: animated ? `${heightPercent}%` : '0%',
                  transitionDelay: `${index * 100}ms`
                }}
              />
              <div className="text-xs text-gray-600 mt-2">
                {days[index] || days[index % 7]}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Score indicators */}
      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>0</span>
        <span>{Math.round(maxScore)}</span>
      </div>
    </div>
  );
}
