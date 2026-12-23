function HeaderButtonText({ children }: { children: React.ReactNode }) {
  return (
    <div className="raised mb-5 px-6 py-2">
      <h1 className="text-base font-medium xl:text-lg">{children}</h1>
    </div>
  );
}

export default HeaderButtonText;
