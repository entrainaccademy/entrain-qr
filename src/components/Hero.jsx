export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative z-10 px-4 pt-2.5 pb-3 text-center sm:px-6 sm:pt-5 sm:pb-5 lg:px-8 lg:pt-6 lg:pb-7"
    >
      <div className="mx-auto max-w-2xl">
        <img
          src="/logo.png"
          alt="Entrain Academy"
          className="mx-auto mb-2 h-11 w-auto object-contain sm:mb-3 sm:h-14 lg:h-16"
        />

        <h1
          id="hero-heading"
          className="text-2xl font-bold tracking-tight text-[#082942] sm:text-4xl lg:text-5xl"
        >
          Explore Us Online
        </h1>

        <div className="mt-1.5 text-sm leading-snug text-[#475569] sm:mt-3 sm:text-base">
          <p>Stay connected with Entrain Academy.</p>
        </div>
      </div>
    </section>
  );
}
