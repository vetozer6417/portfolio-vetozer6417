import Image from 'next/image';
import type { CaseStudy } from '../data/portfolio';
import Bullets from './Bullets';
import Window from './Window';

export default function CaseStudyWindow({ study }: { study: CaseStudy }) {
  return (
    <Window title={study.title} icon={study.icon} className="flex flex-col *:last:flex-1">
      <div className="space-y-4 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-bold text-navy">{study.role}</p>
            <p className="font-sans text-sm text-zinc-600">{study.meta}</p>
          </div>
          {study.logo && <Image {...study.logo} alt={study.logo.alt} className="shrink-0" />}
        </div>
        <div>
          <h3 className="font-bold">Problem</h3>
          <p>{study.problem}</p>
        </div>
        <div>
          <h3 className="font-bold">What I did</h3>
          <Bullets items={study.actions} />
        </div>
        <div className="border-l-4 border-navy bg-[#eef1fb] px-3 py-2">
          <h3 className="font-bold">Result</h3>
          <p>{study.result}</p>
        </div>
        {study.link && (
          <a className="button" href={study.link.href} target="_blank" rel="noopener noreferrer">
            Visit {study.link.label}
          </a>
        )}
      </div>
    </Window>
  );
}
