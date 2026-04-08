import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Ribbons from "@/components/ribbon";
import DarkVeil from "@/components/darkveil";
import Navbar from "@/components/Navbar";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "shortlinks",
  description: "shortlinks helps you shorten your links",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">
        <Navbar />
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <Ribbons
            baseThickness={9}
            colors={["#5227FF"]}
            speedMultiplier={0.47}
            maxAge={500}
            enableFade={false}
            enableShaderEffect={false}
          />
        </div>

        <main className="relative z-10 overflow-hidden">
          <Ribbons
            baseThickness={9}
            colors={["#5227FF"]}
            speedMultiplier={0.47}
            maxAge={500}
            enableFade={false}
            enableShaderEffect={false}
          />
          {children}
        </main>
      </body>
    </html>
  );
}
