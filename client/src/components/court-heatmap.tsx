interface Position {
  x: number; // 0-1, representing court width
  y: number; // 0-1, representing court height  
  frequency: number; // hit frequency at this position
}

interface CourtHeatmapProps {
  positions: Position[];
  className?: string;
}

export default function CourtHeatmap({ positions, className = "" }: CourtHeatmapProps) {
  const maxFrequency = Math.max(...positions.map(p => p.frequency));
  
  return (
    <div className={`relative ${className}`}>
      <div className="text-sm text-gray-600 mb-3">场地覆盖热力图</div>
      
      <div className="relative bg-green-100 rounded-xl p-4" style={{ aspectRatio: '2/1' }}>
        {/* Tennis court outline */}
        <div className="absolute inset-4 border-2 border-green-600 rounded">
          {/* Net line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-green-600 transform -translate-y-0.5" />
          
          {/* Service boxes */}
          <div className="absolute top-0 left-1/4 right-1/4 h-1/2 border-b border-green-600 opacity-50" />
          <div className="absolute bottom-0 left-1/4 right-1/4 h-1/2 border-t border-green-600 opacity-50" />
          <div className="absolute top-1/4 bottom-1/4 left-1/2 w-0.5 bg-green-600 opacity-50 transform -translate-x-0.5" />
        </div>
        
        {/* Heat zones */}
        {positions.map((position, index) => {
          const intensity = position.frequency / maxFrequency;
          const size = 16 + (intensity * 16); // 16-32px diameter
          const opacity = 0.4 + (intensity * 0.5); // 0.4-0.9 opacity
          
          return (
            <div
              key={index}
              className="absolute bg-nike-orange rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-pulse-slow"
              style={{
                left: `${16 + position.x * 68}%`, // Account for padding
                top: `${16 + position.y * 68}%`,
                width: `${size}px`,
                height: `${size}px`,
                opacity,
                animationDelay: `${index * 0.2}s`
              }}
            />
          );
        })}
        
        {/* Legend */}
        <div className="absolute bottom-2 right-2 text-xs text-green-700">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-nike-orange rounded-full opacity-40" />
            <span>较少</span>
            <div className="w-4 h-4 bg-nike-orange rounded-full opacity-90" />
            <span>频繁</span>
          </div>
        </div>
      </div>
    </div>
  );
}
