import { profile } from '../data/profile';

/*
  The site's mark: a terminal prompt tile and the name set in the mono face,
  ending in a block cursor. It glows faintly when its link is hovered.
*/
const Brand = () => (
  <span className="inline-flex items-center gap-2.5">
    <span
      aria-hidden="true"
      className="grid size-8 place-items-center rounded-lg bg-signal-bright/10 font-mono text-[0.8125rem] font-bold text-signal-bright ring-1 ring-signal-bright/40 transition-shadow duration-300 group-hover:shadow-[0_0_20px_-2px_rgb(78_211_142/0.55)]"
    >
      &gt;_
    </span>
    <span className="font-mono text-[1.0625rem] font-semibold tracking-tight text-white">
      {profile.name}
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] animate-blink bg-signal-bright motion-reduce:animate-none"
      />
    </span>
  </span>
);

export default Brand;
