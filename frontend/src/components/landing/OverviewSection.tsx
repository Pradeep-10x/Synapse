import { UserPlus, MessageSquare, Video } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const activity = [
  { icon: UserPlus, text: "Maya joined Design Community", time: "now" },
  { icon: MessageSquare, text: "New message in #general", time: "now" },
  { icon: Video, text: "Call started · 3 people joined", time: "now" },
];

export default function OverviewSection() {
  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative scroll-mt-16 py-20 md:py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <ScrollReveal className="order-last lg:order-first flex justify-center lg:justify-start">
            <div className="w-full max-w-sm rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04),0_30px_60px_-28px_rgba(0,0,0,0.25)] overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-4 border-b border-black/[0.06]">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                <p className="text-sm font-semibold text-neutral-900">Live activity</p>
              </div>
              <ul className="divide-y divide-black/[0.05]">
                {activity.map(({ icon: Icon, text, time }) => (
                  <li key={text} className="flex items-center gap-3 px-5 py-4">
                    <span className="grid place-items-center h-9 w-9 shrink-0 rounded-full bg-blue-50 text-blue-600">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                    <p className="flex-1 text-sm text-neutral-700">{text}</p>
                    <span className="text-xs text-neutral-400">{time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="flex items-center gap-3 mb-5">
              <span className="font-display text-sm italic text-blue-600">01</span>
              <span className="h-px w-8 bg-blue-600/40" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Real-time by default
              </span>
            </div>
            <h2
              id="overview-heading"
              className="font-display text-4xl sm:text-5xl md:text-[3.4rem] font-extrabold tracking-[-0.04em] text-neutral-900 leading-[1.02] mb-6"
            >
              No refresh.
              <br />
              No waiting.
            </h2>
            <p className="text-lg text-neutral-600 max-w-xl leading-relaxed">
              Messages, posts, presence and calls all run over websockets, so the
              moment something happens you see it. No reloads, no polling, no
              spinner limbo.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
