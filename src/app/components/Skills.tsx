import { skills } from '../data/portfolio';
import Window from './Window';

export default function Skills() {
  return (
    <section className="grid w-full max-w-[1100px] grid-cols-1 items-stretch gap-6 pb-10 md:grid-cols-6">
      {skills.map((group, i) => (
        <Window
          key={group.label}
          title={group.label.toLowerCase()}
          icon={group.icon}
          className={`flex flex-col *:last:flex-1 ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}
        >
          <ul className={`grid gap-x-6 gap-y-1 py-4 ${i < 2 ? 'sm:grid-cols-2' : ''}`}>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Window>
      ))}
    </section>
  );
}
