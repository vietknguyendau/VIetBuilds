import { process } from "@/content/business";
import { Section, SectionIntro } from "../ui";

/** The seven-step engagement process. A true sequence, so the steps are numbered. */
export function Process() {
  return (
    <Section id="process" labelledBy="process-title">
      <SectionIntro
        id="process-title"
        title="Our process"
        intro="Every engagement starts by understanding your business, not by selling you technology."
      />
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-7">
        {process.map(({ step, body }, i) => (
          <li
            key={step}
            className="grain spotlight scroll-rise relative flex min-h-[200px] flex-col gap-6 overflow-hidden rounded-tile bg-tile p-5 last:sm:col-span-2 last:lg:col-span-1"
          >
            <span className="font-display text-[3.25rem] font-semibold leading-none tracking-tight text-signal/35" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-semibold leading-snug">
                <span className="sr-only">Step {i + 1}: </span>
                {step}
              </h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
