import React from 'react';

interface TomatoTimerProps {
  progress: number;
  isBreakTime?: boolean;
  size?: number;
}

export function TomatoTimer({ progress, isBreakTime = false, size = 200 }: TomatoTimerProps) {
  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Background tomato/coffee cup */}
      <div
        className={`absolute inset-0 rounded-full shadow-2xl ${
          isBreakTime 
            ? 'bg-gradient-to-br from-green-400 to-green-600'
            : 'bg-gradient-to-br from-red-500 to-red-700'
        }`}
        style={{
          boxShadow: isBreakTime 
            ? 'inset 0 8px 20px rgba(0,0,0,0.2), 0 8px 20px rgba(34, 197, 94, 0.3)'
            : 'inset 0 8px 20px rgba(0,0,0,0.2), 0 8px 20px rgba(239, 68, 68, 0.3)'
        }}
      >
        {!isBreakTime && (
          <>
            {/* Tomato stem */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <div className="w-4 h-6 bg-green-600 rounded-t-full"></div>
              <div className="w-8 h-3 bg-green-500 rounded-full -mt-1"></div>
            </div>
            {/* Tomato highlight */}
            <div className="absolute top-6 left-6 w-8 h-8 bg-white bg-opacity-20 rounded-full blur-sm"></div>
          </>
        )}

        {isBreakTime && (
          <>
            {/* Coffee cup handle */}
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 w-6 h-8 border-4 border-green-300 rounded-r-full"></div>
            {/* Coffee steam */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
              <div className="w-1 h-4 bg-white bg-opacity-40 rounded-full animate-pulse"></div>
              <div className="w-1 h-3 bg-white bg-opacity-30 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-1 h-4 bg-white bg-opacity-40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </>
        )}
      </div>

      {/* Progress ring */}
      <svg
        className="absolute inset-0 transform -rotate-90"
        width={size}
        height={size}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={isBreakTime ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.2)"}
          strokeWidth="6"
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={isBreakTime ? "#ffffff" : "#ffffff"}
          strokeWidth="6"
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
          style={{
            filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.5))'
          }}
        />
      </svg>
    </div>
  );
}