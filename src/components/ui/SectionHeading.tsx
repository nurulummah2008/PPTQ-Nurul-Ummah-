import { ReactNode } from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  light?: boolean;
}

/**
 * Header bagian bergaya editorial modern — tanpa pil, tanpa garis aksen tebal kiri,
 * dan menjaga hierarki tipografi yang lapang.
 */
export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  action,
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter
          ? 'mx-auto max-w-2xl items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCenter ? 'space-y-3' : 'max-w-2xl space-y-3'}>
        {kicker ? (
          <p
            className={`text-xs font-medium tracking-[0.14em] uppercase ${
              light ? 'text-[#C5A874]' : 'text-[#9C7A43]'
            }`}
          >
            {kicker}
          </p>
        ) : null}
        <h2
          className={`font-serif text-3xl font-semibold tracking-tight sm:text-[2.15rem] sm:leading-[1.2] ${
            light ? 'text-white' : 'text-stone-900'
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`text-[15px] leading-relaxed sm:text-base ${
              light ? 'text-emerald-50/85' : 'text-stone-600'
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
