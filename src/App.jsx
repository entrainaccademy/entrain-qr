import Hero from './components/Hero';
import SocialCard from './components/SocialCard';
import { socialLinks } from './data/socialLinks';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#082942]">
      <div aria-hidden="true" className="h-1 w-full shrink-0 bg-[#082942]" />

      <main className="relative flex flex-1 flex-col overflow-hidden min-[1025px]:justify-center">
        {/* Clean two-tone diagonal backdrop with subtle gold divider line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <polygon points="0,460 1440,280 1440,900 0,900" fill="#E9EEF4" />
            <line
              x1="0"
              y1="460"
              x2="1440"
              y2="280"
              stroke="#C59B4D"
              strokeOpacity="0.45"
              strokeWidth="2"
            />
          </svg>
        </div>

        <Hero />

        <section
          id="explore"
          aria-label="Social Media and Contact Links"
          className="relative z-10 px-4 pb-6 sm:px-6 sm:pb-10 lg:px-8 lg:pb-12"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap justify-center gap-6 sm:gap-6 min-[1025px]:grid min-[1025px]:grid-cols-3 min-[1025px]:gap-7">
              {socialLinks.map((item) => (
                <div
                  key={item.id}
                  className="flex w-full min-[481px]:w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] max-w-[400px] min-[481px]:max-w-[380px] min-[1025px]:w-full min-[1025px]:max-w-none"
                >
                  <SocialCard
                    title={item.title}
                    description={item.description}
                    buttonLabel={item.buttonLabel}
                    url={item.url}
                    iconName={item.iconName}
                    accent={item.accent}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
