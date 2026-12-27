export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:justify-between sm:gap-12">
        <p className="max-w-md">
          Hadron Electronics has closed. This site is kept as a portfolio
          project, and board images are illustrative.
        </p>
        <p className="shrink-0">Designed and built by Kartik Tyagi</p>
      </div>
    </footer>
  );
}
