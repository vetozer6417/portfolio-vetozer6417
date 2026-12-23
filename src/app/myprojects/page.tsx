import CaseStudyWindow from '../components/CaseStudyWindow';
import HeaderButtonText from '../components/HeaderButtonText';
import Window from '../components/Window';
import { caseStudies, clientProjects, otherProjects } from '../data/portfolio';

export default function MyProjects() {
  return (
    <main className="flex w-full flex-1 flex-col items-center bg-greenBg px-3 py-8 md:px-5">
      <HeaderButtonText>case studies</HeaderButtonText>
      <div className="grid w-full max-w-[1280px] grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {caseStudies.map((study) => (
          <CaseStudyWindow key={study.id} study={study} />
        ))}
      </div>

      <div className="mt-10">
        <HeaderButtonText>client projects, from pitch to handover</HeaderButtonText>
      </div>
      <div className="grid w-full max-w-[1280px] grid-cols-1 gap-6 lg:grid-cols-3">
        {clientProjects.map((study) => (
          <CaseStudyWindow key={study.id} study={study} />
        ))}
        <Window title="other projects" icon="folder" className="lg:col-span-3">
          <div className="dashed-dividers">
            {otherProjects.map((project) => (
              <div key={project.title} className="py-4">
                <h3 className="text-lg font-bold italic">{project.title}</h3>
                <p>{project.text}</p>
                {project.link && (
                  <a className="link" href={project.link.href} target="_blank" rel="noopener noreferrer">
                    {project.link.label}
                  </a>
                )}
              </div>
            ))}
          </div>
        </Window>
      </div>
    </main>
  );
}
