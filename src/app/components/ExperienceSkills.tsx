import Image from 'next/image';
import Link from 'next/link';
import { award, certificates, education, experience, strengths } from '../data/portfolio';
import EntryItem from './EntryItem';
import Popup from './Popup';
import Window from './Window';

export default function ExperienceSkills() {
  return (
    <section className="flex w-full justify-center bg-greenBg px-3 py-6 md:px-5 lg:py-10">
      <div className="grid w-full max-w-[1280px] grid-cols-1 items-start gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8">
        <Window title="experience" icon="briefcase" className="min-w-0">
          <div className="dashed-dividers">
            {experience.map((entry) => (
              <EntryItem key={entry.id} entry={entry} />
            ))}
          </div>
        </Window>

        <div className="flex min-w-0 flex-col gap-6 lg:gap-8">
          <Window title="what i bring" icon="handshake">
            <div className="dashed-dividers">
              {strengths.map((item) => (
                <div key={item.title} className="py-4">
                  <h3 className="text-lg font-bold italic">{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
              <div className="flex flex-wrap gap-3 py-4">
                <Link href="/myprojects" className="button">
                  See case studies
                </Link>
                <Link href="/aboutme" className="button">
                  All skills
                </Link>
              </div>
            </div>
          </Window>

          <Window title="education" icon="computer">
            <div className="dashed-dividers">
              {education.map((item) => (
                <div key={item.school} className="py-5">
                  {item.logo && <Image src={item.logo} alt="" width={600} height={240} className="mb-3 h-auto w-36" />}
                  <h3 className="text-lg font-bold italic">{item.school}</h3>
                  <p className="font-bold text-navy">{item.detail}</p>
                  <p className="font-sans text-sm text-zinc-600">{item.meta}</p>
                  <p className="mt-1">{item.note}</p>
                </div>
              ))}
            </div>
          </Window>

          <Window title="award" icon="star">
            <div className="py-5">
              <h3 className="text-lg font-bold italic">{award.title}</h3>
              <p lang="th" className="font-bold text-navy">
                {award.thaiTitle}
              </p>
              <p>{award.detail}</p>
              <p className="font-sans text-sm text-zinc-600">{award.meta}</p>
              <div className="mt-3">
                <Popup
                  label="View certificate"
                  title="Certificate"
                  icon="star"
                  wide
                  preview={
                    <Image
                      {...award.ceremony}
                      alt="Award recipients on stage at the CEDT ceremony"
                      sizes="(max-width: 1023px) 100vw, 480px"
                      className="h-auto w-full"
                    />
                  }
                >
                  <Image
                    {...award.certificate}
                    alt="Outstanding Entrepreneur Award certificate"
                    sizes="1000px"
                    className="h-auto w-full"
                  />
                </Popup>
              </div>
            </div>
          </Window>

          <Window title="certificates" icon="folder">
            <ul className="space-y-4 py-5">
              {certificates.map((item) => (
                <li key={item.title} className="flex items-center gap-4">
                  <Image src={item.image} alt="" width={56} height={56} />
                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p>{item.issuer}</p>
                    <p className="font-sans text-sm text-zinc-600">{item.meta}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Window>
        </div>
      </div>
    </section>
  );
}
