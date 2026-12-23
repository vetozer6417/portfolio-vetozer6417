import TitleBar from './TitleBar';

type Props = { title: string; icon: string; className?: string; children: React.ReactNode };

/** A Windows 98 window: gray frame, title bar and a white page inside. */
export default function Window({ title, icon, className = '', children }: Props) {
  return (
    <section className={`window ${className}`}>
      <TitleBar title={title} icon={icon} />
      <div className="sunken mt-1 px-4 md:px-5">{children}</div>
    </section>
  );
}
