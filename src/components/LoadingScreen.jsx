import { Wallet } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--theme-bg-main)] transition-colors duration-300"
    >
      {/* Ambient background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary-600/20 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none animate-pulse" />

      {/* Logo */}
      <div className="relative flex flex-col items-center gap-6 z-10">
        {/* Animated ring */}
        <div className="relative w-24 h-24">
          {/* Outer spinning ring */}
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-500 border-r-primary-400 animate-spin" />
          {/* Mid ring */}
          <div className="absolute inset-2 rounded-full border-2 border-transparent border-b-indigo-500 border-l-indigo-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }} />
          {/* Icon center */}
          <div className="absolute inset-4 rounded-full bg-primary-500/20 border border-primary-500/40 flex items-center justify-center backdrop-blur-sm">
            <Wallet className="w-7 h-7 text-primary-400" />
          </div>
        </div>

        {/* App name */}
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-indigo-400 tracking-tight">
            SmartSpend
          </h1>
          <p className="text-[var(--theme-text-muted)] text-sm">Loading your workspace...</p>
        </div>

        {/* Animated dots */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-primary-500 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s`, animationDuration: '0.8s' }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
