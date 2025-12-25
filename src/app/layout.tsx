import { type Metadata } from 'next';
import '@/styles/globalReset.css';
import '@/styles/global.css';
import { inter } from '@/lib/fonts';

export const metadata: Metadata = {
  title: '<Activity> with NextJS',
  description: '<Activity> with NextJS',
  icons: {
    icon: '/assets/favicon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={inter.className}>
      <body>
        <video
          src='/assets/bg.mp4'
          className='fixed w-full h-screen -z-10 object-cover'
        ></video>
        {children}
      </body>
    </html>
  );
}
