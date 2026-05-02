'use client';
import React from "react";

const STORAGE_KEY = 'shared_count';

export default function Home() {
  const [count, setCount] = React.useState<number>(0);

  // On mount: read saved value from localStorage (client-only, after SSR)
  React.useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      setCount(parseInt(stored, 10));
    }
  }, []);

  // Write to localStorage whenever count changes (notifies other tabs)
  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, count.toString());
  }, [count]);

  // Listen for changes made in other tabs
  React.useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue !== null) {
        setCount(parseInt(e.newValue, 10));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <>
      <div className="bg-zinc-300 w-[100vw] h-[100vh]">
        <div className="flex flex-col items-center justify-center h-full gap-4">
          <h1 className="text-3xl text-black font-bold underline">Hello world!</h1>
          <p>Count: {count}</p>
          <button
            className="bg-zinc-200 rounded-2xl text-black w-[10rem]"
            onClick={() => setCount(c => c + 1)}
          >
            Increment
          </button>
          <button
            className="bg-zinc-200 rounded-2xl text-black w-[10rem]"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}
