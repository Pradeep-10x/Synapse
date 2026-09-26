import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function CtaSection() {
  return (
    <section className="relative px-6 py-24 md:py-36">
      <ScrollReveal className="max-w-6xl mx-auto">
        <h2 className="font-display text-5xl sm:text-6xl md:text-[4.75rem] font-extrabold tracking-[-0.045em] text-neutral-900 leading-[0.96] max-w-3xl">
          Your people are already{" "}
          <span className="italic text-blue-600">talking</span>.
        </h2>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-x-8 gap-y-5">
          <Link
            to="/register"
            className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-white bg-neutral-900 hover:bg-neutral-700 transition-colors"
          >
            Create your account
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <p className="text-neutral-500">
            Free to start. It only takes a minute.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
