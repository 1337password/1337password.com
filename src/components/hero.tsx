import Link from "next/link";
import { Shimmer } from "@/components/shimmer";

export function Hero() {
  return (
    <section id="hero" className="w-full relative">
      <div className="relative flex flex-col items-center w-full px-6">
        <div className="absolute inset-0">
          <div className="absolute inset-0 -z-10 h-150 md:h-200 w-full [background:radial-gradient(125%_125%_at_50%_10%,var(--background)_40%,var(--secondary)_100%)] rounded-b-xl"></div>
        </div>
        <div className="relative z-10 pt-32 max-w-3xl mx-auto h-full w-full flex flex-col gap-10 items-center justify-center">
          <Shimmer
            duration={1.2}
            className="text-xs font-mono [--base-color:var(--color-secondary)] [--base-gradient-color:var(--color-muted-foreground)] dark:[--base-color:var(--color-secondary)] dark:[--base-gradient-color:var(--color-muted-foreground)]"
          >
            INTEGRATE WITH INTELLIGENCE X
          </Shimmer>
          <div className="flex flex-col items-center justify-center gap-5">
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium tracking-tighter text-balance text-center text-primary">
              One credential to rule them all
            </h1>
            <p className="text-base md:text-lg text-center text-muted-foreground font-medium text-balance leading-relaxed tracking-tight">
              Use as your Chrome password manager to autofill leaked
              credentials. Real-time breach insight. Open Source
            </p>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap justify-center">
            <Link
              href="#"
              className="bg-secondary h-9 flex items-center justify-center text-sm font-normal tracking-wide rounded-full text-primary-foreground dark:text-secondary-foreground w-32 px-4 shadow-[inset_0_1px_2px_rgba(255,255,255,0.25),0_3px_3px_-1.5px_rgba(16,24,40,0.06),0_1px_1px_rgba(16,24,40,0.08)] border border-white/[0.12] hover:bg-secondary/80 transition-all ease-out active:scale-95"
            >
              Try for Free
            </Link>
            <Link
              href="#"
              className="h-10 flex items-center justify-center px-5 text-sm font-normal tracking-wide text-primary rounded-full transition-all ease-out active:scale-95 bg-white dark:bg-background border border-[#E5E7EB] dark:border-[#27272A] hover:bg-white/80 dark:hover:bg-background/80"
            >
              Add Extension
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
