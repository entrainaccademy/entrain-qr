import { ArrowRight, Globe, Instagram, MapPin } from 'lucide-react';

const ICON_MAP = {
  Instagram,
  Globe,
  MapPin,
};

const ACCENT_STYLES = {
  instagram: {
    surface:
      'bg-[#FAF3EB] border-[#EBDCC9] hover:bg-[#F7EBDD] hover:border-[#D9A773]',
    iconBox: 'bg-white text-[#C13584] border border-[#F1D9E5] shadow-xs',
    watermarkColor: 'text-[#DFCBB3]',
    button: 'bg-[#082942] group-hover:bg-[#0E3A5C]',
  },
  website: {
    surface:
      'bg-[#F3F6FA] border-[#DCE4F0] hover:bg-[#E9EFF8] hover:border-[#93B4DF]',
    iconBox: 'bg-white text-[#1D4ED8] border border-[#DBEAFE] shadow-xs',
    watermarkColor: 'text-[#CBD7EA]',
    button: 'bg-[#082942] group-hover:bg-[#0E3A5C]',
  },
  google: {
    surface:
      'bg-[#F6F6F2] border-[#E4E3D7] hover:bg-[#EFEFE6] hover:border-[#C59B4D]',
    iconBox: 'bg-white text-[#0F766E] border border-[#CCFBF1] shadow-xs',
    watermarkColor: 'text-[#D6D6C7]',
    button: 'bg-[#082942] group-hover:bg-[#0E3A5C]',
  },
};

export default function SocialCard({
  title,
  description,
  buttonLabel,
  url,
  iconName,
  accent,
}) {
  const IconComponent = ICON_MAP[iconName] || Globe;
  const styles = ACCENT_STYLES[accent] || ACCENT_STYLES.website;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${buttonLabel} - ${title} (opens in a new tab)`}
      className={`group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border p-3.5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#082942] focus-visible:ring-offset-2 sm:p-5 lg:p-6 ${styles.surface}`}
    >
      {/* Subtle decorative right-side watermark echoing the reference card motif */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-4 -bottom-3 opacity-55 transition-transform duration-300 group-hover:scale-105 ${styles.watermarkColor}`}
      >
        <IconComponent className="h-24 w-24 sm:h-28  sm:w-28" strokeWidth={1.25} />
      </div>

      <div className="relative z-10 flex h-full   flex-col">
        <div className="mb-1.5 flex items-center gap-2.5 sm:mb-3 sm:gap-3">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10 sm:rounded-xl ${styles.iconBox}`}
            aria-hidden="true"
          >
            <IconComponent className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
          </div>

          <h2 className="text-base font-bold tracking-tight text-[#082942] sm:text-lg lg:text-xl">
            {title}
          </h2>
        </div>

        <p className="mb-2.5 flex-1 text-xs leading-snug text-[#475569] sm:mb-5 sm:text-sm sm:leading-relaxed">
          {description}
        </p>

        <div>
          <span
            className={`inline-flex min-h-8 items-center justify-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-white transition-colors sm:min-h-10 sm:px-5 sm:py-2 sm:text-sm ${styles.button}`}
          >
            <span>{buttonLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  );
}
