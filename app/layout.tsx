// app/layout.tsx
import "./globals.css";
import { Open_Sans, Roboto_Slab } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";

const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans" });
const robotoSlab = Roboto_Slab({ subsets: ["latin"], variable: "--font-roboto-slab" });

export const metadata = {
  title: "ARKF — Modern Dashboard",
  description: "Clean wealth-style experience.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="qb" className={`${openSans.variable} ${robotoSlab.variable}`}>
      <body>
        {/* Top bar */}
        <header
          className="bg-white/80 backdrop-blur border-b"
          style={{ borderColor: "var(--edge, #e7ecf2)" }}
        >
          <div className="container-max py-3 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                href="/"
                className="h-9 w-9 rounded-full bg-[var(--brand-500,#0B5FFF)] text-white grid place-items-center font-bold"
                aria-label="ARKF Home"
              >
                A
              </Link>
              <Link
                href="/"
                className="font-semibold truncate"
                style={{ fontFamily: "var(--font-roboto-slab)" }}
              >
                ARKF
              </Link>
              <nav className="hidden md:flex items-center gap-6 text-[15px] text-slate-600 ml-6">
                <Link href="/dashboard" className="hover:text-black">Dashboard</Link>
                <Link href="/portfolio" className="hover:text-black">Portfolio</Link>
                <Link href="/summary" className="hover:text-black">Accounts Summary</Link>
                <Link href="/payments" className="hover:text-black">Quick Payments</Link>
                <Link href="/documents" className="hover:text-black">Documents</Link>
                <Link href="/offers" className="hover:text-black">Offers</Link>
                <Link href="/direct-investing" className="hover:text-black">Direct Investing</Link>
                <Link href="/help" className="hover:text-black">Help Centre</Link>
                <Link href="/open" className="text-[var(--brand-600,#0B5FFF)] font-semibold hover:underline">
                  Open / Apply
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <div className="text-sm text-slate-500">© {new Date().getFullYear()} ARKF</div>
            </div>
          </div>
        </header>

        {/* Page grid */}
        <main className="container-max py-6 grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-6">
          {children}
        </main>
      </body>
    </html>
  );
}
