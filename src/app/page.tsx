import { FAQ_ITEMS } from "@/lib/site";

export default function Home() {
  return (
    <main className="bg-bg">
      <section className="relative flex w-full flex-col overflow-hidden bg-bg lg:block">
        <div className="relative h-[42svh] min-h-[16rem] max-h-[26rem] w-full shrink-0 overflow-hidden bg-bg sm:h-[46svh] lg:absolute lg:inset-0 lg:h-full lg:max-h-none">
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

        <div className="relative z-10 -mt-8 flex w-full flex-col justify-start px-6 pb-16 sm:-mt-12 sm:px-12 sm:pb-20 lg:mt-0 lg:min-h-dvh lg:justify-start lg:pt-28 lg:pr-10 lg:pb-16 lg:pl-[48%] xl:pr-16 xl:pl-[50%] 2xl:pt-32 2xl:pr-24 2xl:pb-20 2xl:pl-[52%]">
          <div className="w-full max-w-[40rem] lg:rounded-md lg:bg-bg/88 lg:px-7 lg:py-8 xl:max-w-[42rem]">
            <h1 className="study-heading font-display text-[2.375rem] leading-[1.05] font-normal tracking-[-0.028em] text-fg sm:text-[3.125rem] lg:text-[2.75rem] xl:text-[3.25rem]">
              SMF Wisdom Forge
            </h1>
            <div
              aria-hidden="true"
              className="study-rule my-6 h-px w-20 sm:my-7 sm:w-24"
            />
            <div className="space-y-9 sm:space-y-10">
              {FAQ_ITEMS.map((item) => (
                <div key={item.question}>
                  <h2 className="font-display text-[1.5rem] leading-[1.15] font-normal tracking-[-0.028em] text-fg sm:text-[1.75rem]">
                    {item.question}
                  </h2>
                  <p className="mt-3 font-serif text-[1.0625rem] leading-[1.78] font-normal tracking-[0.004em] text-fg/95 sm:text-[1.125rem] sm:leading-[1.74]">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
