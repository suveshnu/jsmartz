import React, { useEffect, useState } from 'react';

interface AdminSplashProps {
  onComplete: () => void;
  duration?: number;
}

export const AdminSplash: React.FC<AdminSplashProps> = ({ onComplete, duration = 1800 }) => {
  const [stage, setStage] = useState<'enter' | 'visible' | 'exit'>('enter');

  useEffect(() => {
    // Phase 1: Enter -> Visible
    const t1 = setTimeout(() => {
      setStage('visible');
    }, 50);

    // Phase 2: Visible -> Exit (fade out)
    const t2 = setTimeout(() => {
      setStage('exit');
    }, duration - 400);

    // Phase 3: Complete
    const t3 = setTimeout(() => {
      onComplete();
    }, duration);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [duration, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FDFDFC] select-none transition-opacity duration-400 ease-in-out ${
        stage === 'exit' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Centered Uploaded J SMARTZ Logo */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center text-center transition-all duration-700 ease-out transform ${
          stage === 'enter'
            ? 'opacity-0 scale-95'
            : 'opacity-100 scale-100'
        }`}
      >
        <img
          src="/logo.png"
          alt="J SMARTZ Mens Wear"
          className="w-52 sm:w-72 h-auto object-contain select-none drop-shadow-sm"
          loading="eager"
        />
      </div>
    </div>
  );
};
