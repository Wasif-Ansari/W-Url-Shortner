import * as React from 'react';

interface LoaderProps {
  message?: string;
  inline?: boolean;
  size?: number; // diameter in px
}

const Loader: React.FC<LoaderProps> = ({ message = 'Loading...', inline = false, size = 40 }) => {
  const spinner = (
    <div
      className="flex flex-col items-center justify-center gap-2"
      aria-live="polite"
      aria-busy="true"
      role="status"
    >
      <div
        className="border-4 border-slate-300 border-t-blue-500 rounded-full animate-spin"
        style={{ width: size, height: size }}
      />
      {message && <span className="text-sm text-white/80">{message}</span>}
    </div>
  );

  if (inline) return spinner;
  return (
    <div className="w-full flex items-center justify-center py-8">{spinner}</div>
  );
};

export default Loader;
