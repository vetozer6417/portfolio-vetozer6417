import type { Entry } from '../data/portfolio';
import Bullets from './Bullets';
import Popup from './Popup';
import Stats from './Stats';

const SHOWN = 3;

/** One job. Longer ones show the main points and open the rest in a popup. */
export default function EntryItem({ entry }: { entry: Entry }) {
  const { title, subtitle, meta, summary, stats, bullets = [], icon } = entry;
  const isLong = bullets.length > SHOWN + 1;

  return (
    <article className="py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl font-bold italic">{title}</h3>
        <p className="font-sans text-sm text-zinc-600">{meta}</p>
      </div>
      <p className="font-bold text-navy">{subtitle}</p>
      {summary && <p className="mt-2">{summary}</p>}
      {stats && <Stats items={stats} />}
      <Bullets items={isLong ? bullets.slice(0, SHOWN) : bullets} />
      {isLong && (
        <div className="mt-3">
          <Popup label="Read more..." title={title} icon={icon}>
            <p className="font-bold text-navy">{subtitle}</p>
            <p className="font-sans text-sm text-zinc-600">{meta}</p>
            {summary && <p className="mt-2">{summary}</p>}
            {stats && <Stats items={stats} />}
            <Bullets items={bullets} />
          </Popup>
        </div>
      )}
    </article>
  );
}
