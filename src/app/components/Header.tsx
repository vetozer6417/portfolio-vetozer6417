import Image from 'next/image';
import Link from 'next/link';

function NavIcon({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <Link href={href} className="flex w-20 flex-col items-center gap-1 text-center text-xs hover:underline md:w-40 md:text-sm">
      <Image src={icon} alt="" width={45} height={45} className="size-[30px] md:size-[42px]" draggable="false" />
      {label}
    </Link>
  );
}

export default function Header() {
  return (
    <header className="flex w-full flex-col border-b-2 border-[#808080] bg-face">
      <p className="title-gradient mx-1 mt-1 px-2 py-1 text-center text-[11px] text-white sm:text-sm">
        Looking for BA, PO and Product Development roles
      </p>
      <nav aria-label="Main" className="mx-1 flex items-center justify-between py-2 md:mx-3">
        <NavIcon href="/myprojects" icon="/projects-icon.png" label="Case studies" />
        <Link href="/">
          <Image
            src="/main-logo.png"
            alt="Theerat Punyasit, home"
            width={216}
            height={76}
            loading="eager"
            className="h-[38px] w-[108px] md:h-[76px] md:w-[216px]"
            draggable="false"
          />
        </Link>
        <NavIcon href="/aboutme" icon="/social-icon.png" label="Skills & contact" />
      </nav>
    </header>
  );
}
