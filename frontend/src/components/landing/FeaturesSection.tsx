import { Users, MessageCircle, Video, Clapperboard, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const features = [
  {
    icon: Users,
    title: 'Communities',
    description:
      'Public or private spaces with roles, join requests, and their own live group chat.',
  },
  {
    icon: MessageCircle,
    title: 'Direct messages',
    description:
      'One-to-one chats with typing indicators and who’s online, updated in real time.',
  },
  {
    icon: Video,
    title: 'Video & voice calls',
    description:
      'Peer-to-peer WebRTC calls straight from the browser, nothing to install.',
  },
  {
    icon: Clapperboard,
    title: 'Posts, reels & stories',
    description:
      'Share photos and video. Stories quietly disappear after 24 hours.',
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative pt-24 md:pt-32 pb-4 md:pb-6 scroll-mt-16 px-6"
      aria-labelledby="features-heading"
    >
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="max-w-2xl mb-14 md:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <span className="font-display text-sm italic text-blue-600">02</span>
            <span className="h-px w-8 bg-blue-600/40" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Everything in one place
            </span>
          </div>
          <h2
            id="features-heading"
            className="font-display text-4xl sm:text-5xl md:text-[3.4rem] font-extrabold tracking-[-0.04em] text-neutral-900 leading-[1.02]"
          >
            Made for the way people{" "}
            <span className="italic text-blue-600">actually</span> talk.
          </h2>
        </ScrollReveal>

        <div className="border-t border-black/10">
          {features.map(({ icon: Icon, title, description }, index) => (
            <ScrollReveal key={title} delay={index * 60}>
              <article className="grid grid-cols-[auto_1fr] md:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1.4fr)_auto] items-center gap-x-5 md:gap-x-10 gap-y-3 border-b border-black/10 py-7 md:py-9">
                <span className="self-start font-display text-sm md:text-base font-semibold tabular-nums tracking-[0.15em] text-blue-600 pt-1">
                  0{index + 1}
                </span>

                <div className="flex items-center gap-3.5">
                  <span className="grid place-items-center h-10 w-10 shrink-0 rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-[20px] w-[20px]" strokeWidth={1.7} aria-hidden />
                  </span>
                  <h3 className="font-display text-2xl md:text-[1.7rem] font-bold tracking-[-0.02em] text-neutral-900 leading-tight">
                    {title}
                  </h3>
                </div>

                <p className="col-span-2 md:col-span-1 text-[15px] md:text-base text-neutral-600 leading-relaxed">
                  {description}
                </p>

                <ArrowUpRight
                  className="hidden md:block h-6 w-6 text-neutral-300"
                  strokeWidth={1.6}
                  aria-hidden
                />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
