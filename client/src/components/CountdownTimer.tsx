import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 30 * 60)); // Reset to 30 min when reaches 0
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-6 py-3 rounded-full shadow-lg">
      <Clock className="w-5 h-5 animate-pulse" />
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold">OFFER ENDS IN:</span>
        <div className="flex items-center gap-1">
          <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-md min-w-[50px] text-center">
            <span className="text-2xl font-bold tabular-nums">{String(minutes).padStart(2, '0')}</span>
          </div>
          <span className="text-xl font-bold">:</span>
          <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-md min-w-[50px] text-center">
            <span className="text-2xl font-bold tabular-nums">{String(seconds).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
