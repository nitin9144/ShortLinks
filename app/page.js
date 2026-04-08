import Image from "next/image";
import Ribbons from '@/components/ribbon';
import Link from "next/link";
import DarkVeil from "@/components/darkveil";
export default function Home() {
  return (
    <main className="relative h-screen w-full bg-slate-950 flex items-center justify-center overflow-hidden">
  <DarkVeil
  hueShift={0}
  noiseIntensity={0}
  scanlineIntensity={0}
  speed={0.5}
  scanlineFrequency={0}
  warpAmount={0}
/>


      <div className="absolute z-10 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          The ultimate <span className="text-violet-500">URL Shortener</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Create short, powerful links in seconds. Track your performance and reach your audience more effectively with our clean and simple interface.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/shorten" 
            className="px-8 py-4 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg shadow-violet-500/25"
          >
            Get Started for Free
          </Link>
          <Link href="https://github.com/nitin9144">
          <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-full transition-all border border-slate-700">
            View Github
          </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
