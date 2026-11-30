export default function Home() {
  return (
    <main className="bg-bg">
      <section className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-bg lg:block">
        <div className="relative h-[52svh] min-h-[19rem] max-h-[34rem] w-full shrink-0 overflow-hidden bg-bg sm:h-[56svh] lg:absolute lg:inset-0 lg:h-full lg:max-h-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/wisdomforge-hero.png"
            alt="Socrates"
            className="h-full w-full object-cover object-[28%_38%] lg:object-[20%_34%]"
          />
          <div
            aria-hidden="true"
            className="horizon-melt pointer-events-none absolute inset-0 lg:hidden"
          />
          <div
            aria-hidden="true"
            className="study-veil pointer-events-none absolute inset-0 hidden lg:block"
          />
        </div>

        <div className="relative z-10 -mt-10 flex w-full flex-1 flex-col justify-start px-6 pb-16 sm:-mt-14 sm:px-12 sm:pb-20 lg:mt-0 lg:min-h-dvh lg:justify-center lg:pt-20 lg:pr-12 lg:pb-[18vh] lg:pl-[52%] xl:pr-16 xl:pl-[53%] 2xl:pt-24 2xl:pr-24 2xl:pb-[20vh] 2xl:pl-[54%]">
          <div className="w-full max-w-[36rem] xl:max-w-[40rem] 2xl:max-w-[44rem]">
            <h1 className="study-heading reveal-title font-display text-[2.375rem] leading-[1.05] font-normal tracking-[-0.028em] text-fg sm:text-[3.125rem] lg:text-[3.375rem] xl:text-[4rem] 2xl:text-[4.625rem]">
              Mobile Education in the age of AI.
            </h1>
            <div
              aria-hidden="true"
              className="study-rule reveal-rule my-7 h-px w-20 sm:my-8 sm:w-24"
            />
            <p className="study-prose reveal-prose max-w-[38ch] font-serif text-[1.0625rem] leading-[1.78] font-normal tracking-[0.004em] text-fg/95 sm:text-[1.1875rem] sm:leading-[1.74] xl:text-[1.28125rem] xl:leading-[1.72]">
              WisdomForge is a parent-operated mobile education enhancement tool. Ten subjects, four ages. Parents prompt the lesson with AI assistance. The parent is the teacher.
            </p>
            <p className="study-prose mt-6 font-serif text-[0.95rem] leading-snug tracking-[0.04em] text-accent sm:mt-7 sm:text-[1.05rem]">
              Mobile apps coming soon!
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
