import React, { useState, useEffect } from 'react';
import { Clock, Calendar, RefreshCw, Sun, Moon, Zap, Info } from 'lucide-react';
import { Dragon9Time } from '../types';

export const Dragon9Clock: React.FC = () => {
  const [now, setNow] = useState<Date>(new Date());
  const [d9Time, setD9Time] = useState<Dragon9Time>({
    d9Hour: 1,
    d9Minute: 1,
    d9Second: 0,
    isIntermission: false,
    dayProgressPercent: 0,
    formattedTime: '01:01:00 [Dragon 9]'
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const current = new Date();
      setNow(current);

      // Dragon 9 calculation logic:
      // Standard day = 1,440 minutes (86,400 seconds).
      // Dragon 9 day = 26.66 hours total (1,600 minutes / 96,000 seconds).
      // Let's map current seconds of the day into Dragon 9 time:
      const secondsSinceMidnight = current.getHours() * 3600 + current.getMinutes() * 60 + current.getSeconds();
      const totalStandardDaySeconds = 86400;
      const dayProgress = secondsSinceMidnight / totalStandardDaySeconds;
      
      const totalD9Seconds = dayProgress * 96000; // 96,000 seconds in 26.66h
      
      // Let's divide into 26 hours of 3,600 seconds (60 D9 mins) or 54-min hours + intermissions.
      // For precision, let's calculate D9 hour (1 to 26) and minute (1 to 54)
      const d9HourFloat = (totalD9Seconds / 3600) % 26.66;
      const d9Hour = Math.floor(d9HourFloat) + 1;
      const d9Minute = Math.floor((d9HourFloat - (d9Hour - 1)) * 54);
      const d9Second = Math.floor((((d9HourFloat - (d9Hour - 1)) * 54) - d9Minute) * 60);

      // Check for intermissions (e.g., around midday and midnight)
      const isMiddayIntermission = d9Hour === 13 && d9Minute < 18;
      const isMidnightIntermission = d9Hour === 26 && d9Minute < 18;

      setD9Time({
        d9Hour,
        d9Minute,
        d9Second,
        isIntermission: isMiddayIntermission || isMidnightIntermission,
        intermissionType: isMiddayIntermission ? 'Midday' : isMidnightIntermission ? 'Midnight' : undefined,
        dayProgressPercent: +(dayProgress * 100).toFixed(2),
        formattedTime: `D9-H${String(d9Hour).padStart(2, '0')}:M${String(d9Minute).padStart(2, '0')}:S${String(d9Second).padStart(2, '0')}`
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="border border-[#FFBF00]/40 bg-black p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-[0_0_20px_rgba(255,191,0,0.15)]">
        <div>
          <div className="text-xs text-[#FFBF00]/60 tracking-widest uppercase">Temporal Protocol // FluidmotionTV</div>
          <h2 className="text-2xl font-black font-['JetBrains_Mono',monospace] tracking-wider text-[#FFBF00] flex items-center gap-2">
            <Clock className="w-6 h-6 animate-spin" style={{ animationDuration: '15s' }} /> DRAGON 9 SYNCHRONIZED TIME ENGINE
          </h2>
        </div>
        <div className="text-xs font-['JetBrains_Mono5',monospace] bg-[#FFBF00]/10 border border-[#FFBF00]/40 px-3 py-1.5 text-[#FFBF00]">
          PORT WAIKATO (P-DUB) LOCAL: {now.toLocaleTimeString()}
        </div>
      </div>

      {/* Main Clock Display Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Big Clock Card */}
        <div className="lg:col-span-2 border border-[#FFBF00]/40 bg-black p-8 flex flex-col items-center justify-center text-center space-y-6 shadow-[0_0_25px_rgba(255,191,0,0.15)] relative overflow-hidden">
          <div className="absolute top-3 left-3 text-xs tracking-widest text-[#FFBF00]/60 uppercase">
            Protocol: Dragon 9 (26.66h / 54-min hours)
          </div>
          {d9Time.isIntermission && (
            <div className="absolute top-3 right-3 bg-[#FFBF00] text-black text-xs font-bold px-3 py-1 animate-pulse">
              [ACTIVE {d9Time.intermissionType} Intermission: 18 min]
            </div>
          )}

          <div className="space-y-2 mt-4">
            <div className="text-6xl md:text-8xl font-black text-[#FFBF00] font-['JetBrains_Mono',monospace] tracking-wider drop-shadow-[0_0_20px_rgba(255,191,0,0.4)]">
              {String(d9Time.d9Hour).padStart(2, '0')}:{String(d9Time.d9Minute).padStart(2, '0')}:{String(d9Time.d9Second).padStart(2, '0')}
            </div>
            <div className="text-sm text-[#FFBF00]/70 tracking-widest uppercase font-['JetBrains_Mono',monospace]">
              Dragon 9 Synchronized Chronometer // {d9Time.formattedTime}
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full max-w-md space-y-2">
            <div className="flex justify-between text-xs text-[#FFBF00]/70 font-['JetBrains_Mono',monospace]">
              <span>Day Cycle Progress</span>
              <span>{d9Time.dayProgressPercent}%</span>
            </div>
            <div className="w-full h-3 bg-black border border-[#FFBF00]/40 p-0.5">
              <div 
                className="h-full bg-[#FFBF00] transition-all duration-1000 shadow-[0_0_10px_#FFBF00]"
                style={{ width: `${d9Time.dayProgressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Dragon 9 Specs */}
        <div className="border border-[#FFBF00]/40 bg-black p-6 space-y-4 font-['JetBrains_Mono',monospace]">
          <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase border-b border-[#FFBF00]/30 pb-2 flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#FFBF00]" /> Protocol Parameters
          </div>
          <ul className="space-y-3 text-xs text-[#FFBF00]/90">
            <li className="flex justify-between">
              <span className="text-[#FFBF00]/60">Total Day Structure:</span>
              <span className="font-bold">26.66 Hours</span>
            </li>
            <li className="flex justify-between">
              <span className="text-[#FFBF00]/60">Minute Reallocation:</span>
              <span className="font-bold">1,600 min/day</span>
            </li>
            <li className="flex justify-between">
              <span className="text-[#FFBF00]/60">Hour Duration:</span>
              <span className="font-bold">54 Standard Minutes</span>
            </li>
            <li className="flex justify-between">
              <span className="text-[#FFBF00]/60">Midday Intermission:</span>
              <span className="font-bold">18 Minutes</span>
            </li>
            <li className="flex justify-between">
              <span className="text-[#FFBF00]/60">Midnight Intermission:</span>
              <span className="font-bold">18 Minutes</span>
            </li>
            <li className="flex justify-between">
              <span className="text-[#FFBF00]/60">Operational Base:</span>
              <span className="font-bold">Port Waikato (P-Dub)</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Protocol Explanation Card */}
      <div className="border border-[#FFBF00]/40 bg-black p-6 space-y-3">
        <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase flex items-center gap-2">
          <Info className="w-4 h-4 text-[#FFBF00]" /> About the Dragon 9 Protocol
        </div>
        <p className="text-xs text-[#FFBF00]/90 leading-relaxed font-['JetBrains_Mono',monospace]">
          The Dragon 9 Protocol reallocates the standard 1,440 minutes per day into a harmonious 26.66-hour structure with 54-minute hours and two 18-minute intermissions at midday and midnight. Designed for Timothy Mark Dwen's sovereign media pipelines at FluidmotionTV, this protocol optimizes creative flow state, media production pacing, and synchronization across decentralized nodes in Port Waikato (P-Dub).
        </p>
      </div>
    </div>
  );
};
