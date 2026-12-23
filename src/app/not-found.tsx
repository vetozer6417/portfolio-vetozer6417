import Image from 'next/image';
import Link from 'next/link';
import TitleBar from './components/TitleBar';

export default function NotFound() {
  return (
    <main className="flex w-full flex-1 flex-col items-center bg-greenBg px-3 py-16">
      <section className="window w-full max-w-[480px]">
        <TitleBar title="Error" icon="computer" />
        <div className="flex items-center gap-5 px-5 pt-6">
          <Image src="/warning-icon.png" alt="" width={60} height={60} />
          <div>
            <h1 className="font-lato text-2xl font-bold italic">404 Page Not Found</h1>
            <p>This page does not exist.</p>
          </div>
        </div>
        <div className="flex justify-center p-6">
          <Link href="/" className="button">
            Go to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
}
