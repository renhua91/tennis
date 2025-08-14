import { useEffect, useState } from "react";
import { proPlayerAverages } from "@/lib/mock-data";

interface AnalysisChartProps {
  title: string;
  data: {
    forehandSpeed?: number;
    backhandSpeed?: number;
    consistency?: number;
    accuracy?: number;
  };
  className?: string;
}

export default function AnalysisChart({ title, data, className = "" }: AnalysisChartProps) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const metrics = [
    {
      label: "正手",
      value: data.forehandSpeed || 0,
      max: proPlayerAverages.forehandSpeed,
      unit: "km/h",
      color: "bg-nike-orange",
    },
    {
      label: "反手", 
      value: data.backhandSpeed || 0,
      max: proPlayerAverages.backhandSpeed,
      unit: "km/h",
      color: "bg-electric-blue",
    },
  ];

  if (data.consistency !== undefined) {
    metrics.push({
      label: "稳定性",
      value: data.consistency,
      max: proPlayerAverages.consistency,
      unit: "%",
      color: "bg-success-green",
    });
  }

  if (data.accuracy !== undefined) {
    metrics.push({
      label: "精准度",
      value: data.accuracy,
      max: proPlayerAverages.accuracy,
      unit: "%",
      color: "bg-warning-orange",
    });
  }

  return (
    <div className={`${className}`}>
      <div className="flex justify-between text-sm text-gray-600 mb-4">
        <span>{title}</span>
        <span>vs 职业平均</span>
      </div>

      <div className="space-y-4">
        {metrics.map((metric) => {
          const percentage = Math.min((metric.value / metric.max) * 100, 100);
          
          return (
            <div key={metric.label}>
              <div className="flex justify-between text-sm mb-2">
                <span>{metric.label}</span>
                <span className="font-semibold">
                  {Math.round(metric.value)} {metric.unit}
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className={`${metric.color} h-2 rounded-full transition-all duration-1000 ease-out chart-bar`}
                  style={{
                    width: animated ? `${percentage}%` : '0%'
                  }}
                />
              </div>
              
              <div className="text-xs text-gray-500 mt-1">
                职业平均: {metric.max} {metric.unit}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
