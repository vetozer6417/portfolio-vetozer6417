import HeaderButtonText from '../components/HeaderButtonText';
import Skills from '../components/Skills';
import SocialMedia from '../components/SocialMedia';

export default function AboutMe() {
  return (
    <main className="flex w-full flex-1 flex-col items-center bg-greenBg px-3 py-8 md:px-5">
      <HeaderButtonText>my skills</HeaderButtonText>
      <Skills />
      <HeaderButtonText>contact me</HeaderButtonText>
      <SocialMedia />
    </main>
  );
}
