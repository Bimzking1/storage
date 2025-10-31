import { useEffect, useState } from 'react';

export const useDarkMode = () => {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    const html = document?.documentElement;
    if (isDark) {
      html?.classList?.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html?.classList?.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return { isDark, toggleDark: () => setIsDark((v) => !v) };
};
