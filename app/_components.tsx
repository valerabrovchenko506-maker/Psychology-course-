import Link from "next/link";

export function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-5xl px-6 py-10">{children}</div>;
}

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow">
      {children}
    </div>
  );
}

export function ButtonLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center rounded-xl bg-white text-black px-5 py-3 font-semibold hover:opacity-90"
    >
      {children}
    </Link>
  );
}

export function Button({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className="inline-flex items-center justify-center rounded-xl bg-white text-black px-5 py-3 font-semibold hover:opacity-90 disabled:opacity-50"
    >
      {children}
    </button>
  );
}

export function SubtleLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="text-white/80 hover:text-white underline underline-offset-4">{children}</Link>;
}
