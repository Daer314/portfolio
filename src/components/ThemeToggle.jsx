import React, { useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

// The initial class on <html> is set by the inline script in public/index.html
// (saved choice, else the OS preference), so read it from there.
const ThemeToggle = () => {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch (e) {
      // Storage unavailable (e.g. private mode): the toggle still works for this visit.
    }
  };

  return (
    <button
      type='button'
      role='switch'
      aria-checked={dark}
      aria-label='Dark mode'
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className='relative z-10 ml-4 inline-flex h-7 w-14 shrink-0 items-center rounded-full bg-slate-300 dark:bg-[#233554] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0a192f]'
    >
      <span
        className={`inline-flex h-5 w-5 items-center justify-center rounded-full shadow transition-transform duration-300 ${
          dark ? 'translate-x-8 bg-[#ccd6f6]' : 'translate-x-1 bg-white'
        }`}
      >
        {dark ? (
          <FaMoon size={11} className='text-[#0a192f]' />
        ) : (
          <FaSun size={12} className='text-amber-500' />
        )}
      </span>
    </button>
  );
};

export default ThemeToggle;
