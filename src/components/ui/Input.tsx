import { InputHTMLAttributes, forwardRef, useEffect, useRef, useState } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: React.ReactNode;
  typingPlaceholder?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, icon, typingPlaceholder, className = '', placeholder, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1.5">{label}</label>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>
          )}
          <input
            ref={ref}
            className={`w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition ${
              icon ? 'pl-10' : ''
            } ${className}`}
            placeholder={placeholder}
            {...props}
          />
          {typingPlaceholder && !props.value && (
            <TypingPlaceholder text={typingPlaceholder} paddingLeft={icon ? 'pl-10' : 'pl-4'} />
          )}
        </div>
      </div>
    );
  }
);
Input.displayName = 'Input';

function TypingPlaceholder({ text, paddingLeft }: { text: string; paddingLeft: string }) {
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing');
  const indexRef = useRef(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (indexRef.current <= text.length) {
        setDisplayed(text.slice(0, indexRef.current));
        indexRef.current += 1;
        timeout = setTimeout(() => {}, 90);
      } else {
        timeout = setTimeout(() => setPhase('pausing'), 1400);
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('deleting'), 600);
    } else {
      if (indexRef.current > 0) {
        indexRef.current -= 1;
        setDisplayed(text.slice(0, indexRef.current));
        timeout = setTimeout(() => {}, 45);
      } else {
        timeout = setTimeout(() => setPhase('typing'), 400);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, phase, text]);

  return (
    <span
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${paddingLeft} text-sm text-slate-400 select-none`}
    >
      {displayed}
      <span className="inline-block w-px h-4 bg-sky-400 ml-0.5 animate-pulse" />
    </span>
  );
}
