import { Link } from '@tanstack/react-router';
import { IMAGES } from '../constants/images';
import { ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  showCta?: boolean;
  minHeight?: string;
  backgroundImage?: string;
}

export default function HeroSection({
  title = 'Alpha Omega Travels',
  subtitle = 'Your Journey, Our Passion',
  showCta = true,
  minHeight = 'min-h-[85vh]',
  backgroundImage = IMAGES.heroBanner,
}: HeroSectionProps) {
  return (
    <section
      className={`relative ${minHeight} flex items-center justify-center overflow-hidden`}
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm border border-gold/40 rounded-full px-5 py-2 mb-6">
          <span className="text-gold text-sm font-body font-semibold tracking-wider uppercase">
            ✈ Explore the World with Us
          </span>
        </div>

        <h1 className="font-heading font-black text-5xl md:text-7xl text-white mb-4 leading-tight drop-shadow-lg">
          {title}
        </h1>

        <div className="w-24 h-1 gold-gradient mx-auto mb-6 rounded-full" />

        <p className="font-body text-xl md:text-2xl text-white/90 mb-4 font-light tracking-wide">
          {subtitle}
        </p>

        <p className="font-body text-base text-white/75 mb-10 max-w-2xl mx-auto leading-relaxed">
          Discover breathtaking destinations across India and the world. From the snow-capped peaks 
          of Kashmir to the vibrant shores of Goa, and beyond to Singapore, Hong Kong & Japan.
        </p>

        {showCta && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/domestic"
              className="inline-flex items-center justify-center px-8 py-3.5 gold-gradient text-white font-body font-semibold rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Explore Domestic Tours
            </Link>
            <Link
              to="/international"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white/15 backdrop-blur-sm border border-white/40 text-white font-body font-semibold rounded-full hover:bg-white/25 hover:-translate-y-0.5 transition-all duration-200"
            >
              International Tours
            </Link>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      {showCta && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
          <ChevronDown size={28} />
        </div>
      )}
    </section>
  );
}
