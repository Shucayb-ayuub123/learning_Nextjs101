import Link from "next/link";

export default function DashboardLayout({ children }) {
  return (
    <section>
      <h2>Dashboard Menu</h2>

      <nav>
        <Link href="/Dashboard">Dashboard</Link> |
        <Link href="/Dashboard/setting">Settings</Link>
      </nav>

      <main>
        {children}
      </main>
    </section>
  );
}