import Link from "next/link";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-footer">

      <div className="mx-auto flex min-h-[72px] w-full max-w-7xl items-center justify-between gap-5 px-5 md:px-8 lg:px-12">

        <Link
          href="/"
          className="flex whitespace-nowrap text-base font-bold tracking-tight text-white sm:text-xl md:text-2xl"
        >
          <img
            className="w-7 -translate-y-1"
            src="logo-bue.svg"
          />
          
          <span className="ml-4 font-['Playfair_Display'] font-light text-[clamp(10px,10vw,50px)] text-[#F4C3A8]">
              Lese
              <span className="italic tracking-normal text-[#F2C676]">
                Ly
              </span>
          </span>

        </Link>

        <Navbar />

      </div>

    </header>
  );
}