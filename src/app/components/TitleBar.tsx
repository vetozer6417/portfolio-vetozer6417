import Image from 'next/image';

export default function TitleBar({ title, icon, onClose }: { title: string; icon: string; onClose?: () => void }) {
  return (
    <div className="title-gradient flex items-center gap-2 px-1.5 py-1 text-white">
      <Image src={`/win98/${icon}.png`} alt="" width={20} height={20} unoptimized className="pixelated" />
      <h2 className="flex-1 truncate text-sm font-bold md:text-base">{title}</h2>
      {onClose ? (
        <button type="button" onClick={onClose} aria-label="Close" className="window-control">
          <CloseMark />
        </button>
      ) : (
        <div className="flex" aria-hidden="true">
          <span className="window-control">
            <svg viewBox="0 0 12 12"><path d="M2 9h6v2H2z" /></svg>
          </span>
          <span className="window-control">
            <svg viewBox="0 0 12 12"><path d="M1 1h10v10H1zM2 3v7h8V3z" fillRule="evenodd" /></svg>
          </span>
          <span className="window-control ml-0.5">
            <CloseMark />
          </span>
        </div>
      )}
    </div>
  );
}

function CloseMark() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 2h2l2 2 2-2h2L7 5.5 10 10H8L6 7.5 4 10H2l3-4.5z" />
    </svg>
  );
}
