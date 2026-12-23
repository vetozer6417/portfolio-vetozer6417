export default function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 list-[square] space-y-1.5 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
