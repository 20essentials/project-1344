'use client';

import clsx from 'clsx';
import { Activity, useLayoutEffect, useRef, useState } from 'react';

const data = {
  video1: 'Video 1',
  video2: 'Video 2',
  video3: 'Video 3'
};

export const styles = {
  nav: 'absolute left-1/2 -translate-x-1/2 bg-gray-900 flex top-[2vmax] rounded-3xl px-1.5',
  button: 'p-[0.5vmax] rounded-2xl border-solid',
  buttonActive: 'text-blue-400',
  main: 'w-[70%] h-[36vmax] bg-gray-900 left-1/2 top-1/2 -translate-1/2 absolute rounded-2xl',
  video: 'w-full h-full rounded-[inherit] object-cover'
};

export function Main() {
  const [currentTab, setCurrentTab] = useState(data.video1);

  return (
    <>
      <nav className={styles.nav}>
        {Object.entries(data).map(([key, value]) => (
          <button
            className={clsx(styles.button, {
              [styles.buttonActive]: value === currentTab
            })}
            key={key}
            onClick={() => setCurrentTab(value)}
          >
            {value}
          </button>
        ))}
      </nav>

      <main className={styles.main}>
        {Object.entries(data).map(([key, value]) => (
          <Activity
            key={key}
            mode={value === currentTab ? 'visible' : 'hidden'}
          >
            <AmVideo src={`/assets/${key}.mp4`} />
          </Activity>
        ))}
      </main>
    </>
  );
}

export function AmVideo({ src }: { src: string }) {
  const refVideo = useRef<HTMLVideoElement | null>(null);

  useLayoutEffect(() => {
    const videoElement = refVideo.current;

    return () => {
      videoElement?.pause();
    };
  }, []);

  return <video src={src} ref={refVideo} controls className={styles.video} />;
}
