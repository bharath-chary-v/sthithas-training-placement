import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative bg-[var(--bedrock)] text-[var(--stone)]/60 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-sthithas-light.png"
            alt="Sthitha's"
            width={1219}
            height={758}
            className="h-16 w-auto"
          />
          <span className="text-sm">Training &amp; Placement</span>
        </div>
        <p className="text-xs font-mono uppercase tracking-widest">
          Train &middot; Develop &middot; Place
        </p>
        <p className="text-xs">&copy; {new Date().getFullYear()} Sthitha&rsquo;s Training &amp; Placement. All rights reserved.</p>
      </div>
    </footer>
  );
}
