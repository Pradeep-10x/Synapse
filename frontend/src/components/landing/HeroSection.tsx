import { Link } from "react-router-dom";
import { ArrowRight, Video, Phone, Mic, PhoneOff } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative overflow-hidden flex items-center pt-32 pb-16 md:pt-40 md:pb-24"
    >
      <div className="max-w-6xl mx-auto w-full px-6 grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-12 items-center">
        <ScrollReveal className="text-center lg:text-left">
          <h1 className="font-display text-5xl sm:text-6xl md:text-[4.4rem] font-extrabold tracking-[-0.035em] text-neutral-900 leading-[1.03] mb-6">
            Be there as it{" "}
            <span className="relative inline-block italic text-blue-600">
              happens
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="accent-underline absolute -bottom-1.5 left-0 w-full h-3 text-blue-500"
              >
                <path
                  d="M2 8 C 50 2, 150 2, 198 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="text-lg text-neutral-600 leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
            A social app that actually feels live: communities, messaging,
            stories and video calls, with nothing to refresh.
          </p>

          <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3">
            <Link
              to="/register"
              className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold text-white bg-neutral-900 hover:bg-neutral-700 transition-colors"
            >
              Get started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center w-full sm:w-auto px-7 py-3.5 rounded-full font-semibold text-neutral-700 border border-black/15 hover:border-black/30 hover:bg-white/50 transition-colors"
            >
              Log in
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm text-neutral-400">
            <span>No installs</span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span>Runs in your browser</span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <span>Free to start</span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120} className="relative">
          <CardStack />
        </ScrollReveal>
      </div>
    </section>
  );
}

function CardStack() {
  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-md lg:mr-0">
      <div className="absolute -right-4 -top-10 z-0 w-44 rotate-6 rounded-2xl border border-black/[0.06] bg-white p-3 shadow-[0_18px_50px_-16px_rgba(0,0,0,0.25)]">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
          <span className="text-[11px] font-medium text-neutral-500">Live · 02:14</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            ["A", "bg-blue-600"],
            ["R", "bg-emerald-600"],
            ["P", "bg-fuchsia-600"],
            ["M", "bg-amber-500"],
          ].map(([n, c], i) => (
            <div
              key={i}
              className={`grid aspect-square place-items-center rounded-lg ${c} text-xs font-semibold text-white ${i === 0 ? "ring-2 ring-blue-300" : ""}`}
            >
              {n}
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-2 text-neutral-400">
          <Mic className="h-3.5 w-3.5" />
          <Video className="h-3.5 w-3.5" />
          <span className="grid h-5 w-5 place-items-center rounded-full bg-red-500 text-white">
            <PhoneOff className="h-3 w-3" />
          </span>
        </div>
      </div>

      <div className="relative z-10 rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04),0_30px_60px_-24px_rgba(0,0,0,0.28)] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-black/[0.06]">
          <div className="flex items-center gap-3">
            <div className="grid place-items-center h-10 w-10 rounded-full bg-blue-600 text-white text-sm font-semibold">
              DC
            </div>
            <div>
              <p className="text-sm font-semibold text-neutral-900 leading-tight">
                Design Community
              </p>
              <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                12 online now
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-neutral-400">
            <Phone className="h-[18px] w-[18px]" strokeWidth={1.75} />
            <Video className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </div>
        </div>

        <div className="px-5 py-5 space-y-4 bg-neutral-50/60">
          <Bubble side="in" name="Aisha">Anyone free to review the new flow?</Bubble>
          <Bubble side="out">On it, hopping on a call 🎥</Bubble>
          <Bubble side="in" name="Rohan">joining!</Bubble>
          <div className="flex items-center gap-2 text-neutral-400 text-xs pl-1">
            <span className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-300" />
            </span>
            Priya is typing…
          </div>
        </div>
      </div>

      <div className="absolute -left-4 sm:-left-8 -bottom-6 z-20 flex items-center gap-2.5 rounded-xl border border-black/[0.06] bg-white px-3.5 py-2.5 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.28)]">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-600 text-xs font-semibold text-white">
          M
        </span>
        <div className="leading-tight">
          <p className="text-xs font-semibold text-neutral-900">Maya joined</p>
          <p className="text-[11px] text-neutral-500">#general · just now</p>
        </div>
      </div>
    </div>
  );
}

function Bubble({
  side,
  name,
  children,
}: {
  side: "in" | "out";
  name?: string;
  children: React.ReactNode;
}) {
  if (side === "out") {
    return (
      <div className="flex justify-end">
        <p className="max-w-[80%] rounded-2xl rounded-br-md bg-blue-600 px-4 py-2.5 text-sm text-white">
          {children}
        </p>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-2.5">
      <div className="grid place-items-center h-7 w-7 shrink-0 rounded-full bg-neutral-200 text-[11px] font-semibold text-neutral-600">
        {name?.[0]}
      </div>
      <div>
        <p className="mb-1 text-[11px] text-neutral-400">{name}</p>
        <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-neutral-100 px-4 py-2.5 text-sm text-neutral-700">
          {children}
        </p>
      </div>
    </div>
  );
}
