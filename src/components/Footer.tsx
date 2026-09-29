export default function Footer() {
  return (
    <footer className="relative bg-[var(--bedrock)] text-[var(--stone)]/60 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="font-display text-xl text-[var(--stone)]">Sthitha&rsquo;s</span>
          <span className="ml-2 text-sm">Training &amp; Placement</span>
        </div>
        <p className="text-xs font-mono uppercase tracking-widest">
          Train &middot; Develop &middot; Place
        </p>
        <p className="text-xs">&copy; {new Date().getFullYear()} Sthitha&rsquo;s Training &amp; Placement. All rights reserved.</p>
      </div>
    </footer>
  );
}
