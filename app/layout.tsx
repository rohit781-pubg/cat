import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata = {
  title: "CAT 99 Prep",
  description: "CAT prep app with Supabase"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
