import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/**
 * A screenshot of one of our dashboards, framed like an app window and linked to the live demo.
 * image: { src, alt, width, height }. label: the window title. href: where a click goes.
 */
const ScreenshotFrame = ({ image, label, href, linkLabel }) => (
  <Link to={href} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-cream" aria-label={linkLabel}>
    <div className="relative rounded-md overflow-hidden border border-forest-deep/15 shadow-xl bg-white transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
      <div className="flex items-center gap-1.5 px-4 py-2.5 bg-sand-light border-b border-forest-deep/10" aria-hidden="true">
        <span className="w-2 h-2 bg-accent" />
        <span className="w-2 h-2 bg-sandstone" />
        <span className="w-2 h-2 bg-sage" />
        <span className="ml-3 text-xs font-medium text-charcoal-light">{label}</span>
        <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-accent opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
          Open the demo <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className="w-full h-auto"
      />
    </div>
  </Link>
);

export default ScreenshotFrame;
