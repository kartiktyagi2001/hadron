interface PageHeaderProps {
  title: string;
  children?: React.ReactNode;
}

export default function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <header className="shell pb-12 pt-16 sm:pb-16 sm:pt-24">
      <h1 className="max-w-3xl text-4xl sm:text-5xl">{title}</h1>
      {children && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{children}</p>
      )}
    </header>
  );
}
