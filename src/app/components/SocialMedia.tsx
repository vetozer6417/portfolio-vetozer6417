import Image from 'next/image';
import { profile } from '../data/portfolio';
import Window from './Window';

const socials = [
  { icon: 'Google', text: profile.email, href: `mailto:${profile.email}` },
  { icon: 'Github', text: 'vetozer6417', href: profile.github },
  { icon: 'Vector', text: 'Theerat (Que) Punyasit', href: profile.linkedin },
  { icon: 'Location_Pin', text: profile.location },
];

export default function SocialMedia() {
  return (
    <Window title="let's get connected!" icon="mail" className="w-full max-w-[520px]">
      <ul className="dashed-dividers">
        {socials.map(({ icon, text, href }) => (
          <li key={icon} className="flex items-center gap-4 py-3">
            <Image src={`/svg/${icon}.svg`} alt="" width={22} height={22} unoptimized />
            {href ? (
              <a href={href} className="link break-all" target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                {text}
              </a>
            ) : (
              <span>{text}</span>
            )}
          </li>
        ))}
      </ul>
    </Window>
  );
}
