import Image from 'next/image';
import type { Entry } from '../data/portfolio';
import Bullets from './Bullets';
import Popup from './Popup';

const SHOWN = 3;

/** One job. Longer ones show the main points and open the rest in a popup. */
export default function EntryItem({ entry }: { entry: Entry }) {
  const { title, subtitle, meta, summary, bullets = [], icon, link, logo } = entry;
  const isLong = bullets.length > SHOWN + 1;

  return (
    <article className="py-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold italic">{title}</h3>
          <p className="font-bold text-navy">{subtitle}</p>
          <p className="font-sans text-sm text-zinc-600">{meta}</p>
        </div>
        {logo && <Image {...logo} alt={logo.alt} className="shrink-0" />}
      </div>
      {summary && <p className="mt-2">{summary}</p>}
      <Bullets items={isLong ? bullets.slice(0, SHOWN) : bullets} />
      {isLong && (
        <div className="mt-3">
          <Popup label="Read more..." title={title} icon={icon}>
            <p className="font-bold text-navy">{subtitle}</p>
            <p className="font-sans text-sm text-zinc-600">{meta}</p>
            {summary && <p className="mt-2">{summary}</p>}
            <Bullets items={bullets} />
          </Popup>
        </div>
      )}
      {link && (
        <a className="button mt-3" href={link.href} target="_blank" rel="noopener noreferrer">
          Visit {link.label}
        </a>
      )}
    </article>
  );
}
