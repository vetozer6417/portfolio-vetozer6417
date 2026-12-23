import Aboutme from './components/Aboutme';
import ExperienceSkills from './components/ExperienceSkills';

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col items-center bg-greenBg">
      <Aboutme />
      <ExperienceSkills />
    </main>
  );
}
