export default function Home() {
  return (
    <main>
      <section className="grid min-h-[min(100dvh,52rem)] lg:grid-cols-2">
        <div className="relative min-h-[42vh] bg-black lg:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/wisdomforge-hero.png"
            alt="Socrates"
            className="absolute inset-0 h-full w-full object-cover object-left opacity-80"
          />
        </div>
        <div className="flex flex-col justify-center px-4 py-14 sm:px-10 lg:px-14">
          <h1 className="max-w-[12ch] font-display text-4xl leading-[1.12] font-normal text-fg sm:text-5xl lg:text-[3.6rem]">
            Mobile Education in the age of AI.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            WisdomForge is a parent-operated mobile education enhancement tool. Ten subjects, four ages. Parents prompt the lesson with AI assistance. The parent is the teacher.
          </p>
        </div>
      </section>
    </main>
  );
}
