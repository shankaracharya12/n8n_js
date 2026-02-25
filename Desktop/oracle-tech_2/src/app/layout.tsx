import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import AuthSessionProvider from "@/components/AuthSessionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Oracle Tech | Advanced Technology Solutions",
  description:
    "Oracle Tech provides wholesale electronics, custom software publishing, computer programming, and integrated security systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bodyClass = `${geistSans.variable} ${geistMono.variable} antialiased`;
  const wrapperClass = "min-h-screen";

  const footerClass = "border-t";
  const footerLinkClass = "hover:opacity-90";

  return (
    <html lang="en">
      <body className={bodyClass}>
        <AuthSessionProvider>
          <div className={wrapperClass}>
            <Header />

            <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>

            <footer className={footerClass}>
              <div className="mx-auto max-w-6xl px-6 py-8">
                <div className="grid gap-8 md:grid-cols-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Image
                        src="/oracle-tech-logo.png"
                        alt="Oracle Tech Logo"
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                      />
                      <div className="leading-tight">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.3em]">
                          Oracle
                        </p>
                        <p className="text-sm font-semibold tracking-[0.18em] text-accent">
                          TECH
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-xs">
                      Integrated technology solutions for hardware, software, and
                      security.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.22em]">
                      Contact
                    </h3>
                    <div className="mt-4 space-y-2 text-xs">
                      <p>
                        <a href="mailto:oracletech222@gmail.com" className="text-accent">
                          oracletech222@gmail.com
                        </a>
                      </p>
                      <p>
                        <a href="tel:+9779844901712" className="text-accent">
                          +977 9844901712
                        </a>
                      </p>
                      <p>Pokhara 6, Jarebar, Nepal</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.22em]">
                      Services
                    </h3>
                    <div className="mt-4 space-y-2 text-xs">
                      <p>Wholesale Electronics</p>
                      <p>Software Publishing</p>
                      <p>Computer Programming</p>
                      <p>Security Systems</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs sm:flex-row">
                  <p>© {new Date().getFullYear()} Oracle Tech. All rights reserved.</p>
                  <div className="flex gap-4">
                    <Link href="/" className={footerLinkClass}>
                      Home
                    </Link>
                    <Link href="/about" className={footerLinkClass}>
                      About
                    </Link>
                    <Link href="/contact" className={footerLinkClass}>
                      Contact
                    </Link>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
                     
