import Link from "next/link";

export default function NavBar() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-xl font-bold text-blue-400">
          CAT 99 Prep
        </Link>
        <nav className="flex gap-4 text-sm text-slate-300">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/mocks">Mocks</Link>
          <Link href="/reports">Reports</Link>
          <Link href="/profile">Profile</Link>
          <Link href="/login">Login</Link>
        </nav>
      </div>
    </header>
  );
}
