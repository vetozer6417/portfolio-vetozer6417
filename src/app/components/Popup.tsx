'use client';

import { useRef } from 'react';
import TitleBar from './TitleBar';

type Props = { label: string; title: string; icon: string; wide?: boolean; preview?: React.ReactNode; children: React.ReactNode };

/** A button, with an optional clickable preview above it, that opens a Windows 98 dialog. Escape, OK, X and clicking outside all close it. */
export default function Popup({ label, title, icon, wide, preview, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => dialog.current?.showModal();
  const close = () => dialog.current?.close();

  return (
    <>
      {preview && (
        <button type="button" aria-label={label} className="mb-3 block w-full cursor-pointer" onClick={open}>
          {preview}
        </button>
      )}
      <button type="button" className="button" onClick={open}>
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className={`window popup ${wide ? 'popup-wide' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex max-h-[calc(85dvh-6px)] flex-col">
          <TitleBar title={title} icon={icon} onClose={close} />
          <div className="sunken mt-1 min-h-0 flex-1 overflow-y-auto p-4 md:p-5">{children}</div>
          <div className="flex justify-end p-2">
            <button type="button" className="button" onClick={close}>
              OK
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
