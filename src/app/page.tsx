export default function Home() {
  return (
    <main className="bg-bg">
      <section className="grid min-h-[calc(100dvh-3.85rem)] bg-bg lg:grid-cols-[minmax(0,56%)_minmax(0,44%)] xl:grid-cols-[minmax(0,58%)_minmax(0,42%)]">
        <div className="relative min-h-[44vh] overflow-hidden bg-bg sm:min-h-[50vh] lg:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/wisdomforge-hero.png"
            alt="Socrates"
            className="absolute inset-0 h-full w-full object-cover object-left lg:object-[18%_50%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-gradient-to-r from-transparent to-bg lg:block"
          />
        </div>
        <div className="relative z-10 flex items-center justify-center px-4 py-8 sm:px-8 sm:py-12 lg:justify-start lg:py-14 lg:pr-7 lg:pl-0 xl:pr-12 2xl:pr-16">
          <div className="w-full max-w-[38rem] rounded-[4px] border border-ink/12 bg-paper px-7 py-9 shadow-[0_24px_56px_-12px_rgb(16_12_9/0.72),0_4px_14px_-2px_rgb(16_12_9/0.45)] sm:px-10 sm:py-11 lg:-ml-10 lg:px-9 lg:py-11 xl:-ml-14 xl:px-12 xl:py-13">
            <h1 className="font-display text-[2.125rem] leading-[1.1] font-medium tracking-[-0.025em] text-ink sm:text-[2.625rem] lg:text-[2.75rem] xl:text-[3.125rem]">
              Mobile Education in the age of AI.
            </h1>
            <div className="my-6 h-px w-14 bg-accent sm:my-7 sm:w-16" aria-hidden="true" />
            <p className="max-w-[58ch] font-serif text-[1.0625rem] leading-[1.72] font-normal text-ink sm:text-[1.125rem] sm:leading-[1.72]">
              WisdomForge is a parent-operated mobile education enhancement tool. Ten subjects, four ages. Parents prompt the lesson with AI assistance. The parent is the teacher.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
