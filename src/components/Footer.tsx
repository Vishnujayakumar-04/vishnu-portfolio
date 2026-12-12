import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

// The contact links live in the Get in touch section just above, so the footer stays short.
const Footer = () => (
  <footer className="on-ink border-t border-white/10">
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      {/* Three columns: an empty one on the left keeps the copyright line truly centred. */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <span aria-hidden="true" />
        <p className="text-center text-sm text-white/60">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a
          href="#top"
          className="group glass inline-flex items-center gap-2 justify-self-end whitespace-nowrap rounded-full border border-white/15 p-1.5 text-sm font-semibold text-white transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/35 sm:pl-4"
        >
          {/* On phones only the arrow shows, so the copyright line stays centred. */}
          <span className="max-sm:sr-only">Back to top</span>
          <span className="grid size-7 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
            <ArrowUp
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </span>
        </a>
      </div>

      <p className="mx-auto mt-8 max-w-3xl border-t border-white/10 pt-6 text-center text-xs leading-relaxed text-white/45">
        Disclaimer: this is my personal portfolio. The views and project write-ups here are my own and don&apos;t
        represent Lex Carta (JustAct) or any other employer. Product names and logos, such as AWS, Docker, Kubernetes
        and Jenkins, are trademarks of their owners and appear only to name the tools I use.
      </p>
    </div>
  </footer>
);

export default Footer;
