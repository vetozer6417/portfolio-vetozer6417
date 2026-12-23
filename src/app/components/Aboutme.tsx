'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ReactTyped } from 'react-typed';
import { highlights, profile } from '../data/portfolio';

export default function Aboutme() {
  return (
    <section className="flex w-full justify-center bg-[#e6e6e6] px-5 py-8">
      <div className="flex w-full max-w-[1280px] flex-col">
        <p className="text-lg">Hello I&apos;m</p>
        <h1 className="font-lato text-4xl font-bold italic lg:text-5xl">{profile.name}</h1>
        <p className="mt-1">{profile.headline}</p>
        <div className="sunken mt-4 px-4 py-4 font-lato text-base lg:px-5 lg:text-lg">
          <p className="font-bold">
            I want to work as{' '}
            <ReactTyped
              className="text-navy"
              strings={profile.roles}
              typeSpeed={60}
              backSpeed={35}
              backDelay={1800}
              loop
            />
          </p>
          <p className="mt-1">{profile.summary}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="button button-large">
            Email me
          </a>
          <a href={profile.linkedin} className="button button-large" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <Link href="/myprojects" className="button button-large">
            Case studies
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <li key={item.value} className="raised px-4 py-3 font-lato">
              <strong className="block text-2xl">{item.value}</strong>
              <span className="block">{item.label}</span>
              <span className="mt-1 block text-sm text-zinc-700">{item.source}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-col gap-3 text-sm md:flex-row md:gap-8">
          <p className="flex items-center gap-3">
            <Image src="/thai-flag-icon.png" width={30} height={30} alt="" />
            {profile.location}
          </p>
          <p className="flex items-center gap-3">
            <Image src="/languages.png" width={30} height={30} alt="" />
            {profile.languages}
          </p>
        </div>
      </div>
    </section>
  );
}
