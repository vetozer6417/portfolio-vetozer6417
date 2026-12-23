import type { Stat } from '../data/portfolio';

export default function Stats({ items }: { items: Stat[] }) {
  return (
    <ul className="mt-3 grid grid-cols-2 gap-2">
      {items.map((item) => (
        <li key={item.label} className="raised px-2 py-2 sm:px-3">
          <strong className="block text-base text-navy sm:text-xl">{item.value}</strong>
          <span className="block text-sm">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
