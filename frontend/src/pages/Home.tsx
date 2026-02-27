import { Link } from '@tanstack/react-router';
import HeroSection from '../components/HeroSection';
import DestinationCard from '../components/DestinationCard';
import { IMAGES } from '../constants/images';
import { Star, Users, Globe, Award, ArrowRight } from 'lucide-react';

const featuredDestinations = [
  {
    image: IMAGES.goa,
    name: 'Goa',
    description: 'Sun-kissed beaches, vibrant nightlife, and Portuguese heritage. Our specialty destination!',
    badge: '⭐ Specialty',
    badgeColor: 'gold' as const,
  },
  {
    image: IMAGES.kashmir,
    name: 'Kashmir',
    description: 'The paradise on earth — Dal Lake, Mughal gardens, and snow-capped Himalayan peaks.',
    badge: 'Popular',
    badgeColor: 'teal' as const,
  },
  {
    image: IMAGES.dubai,
    name: 'Dubai',
    description: 'The city of superlatives — Burj Khalifa, desert safaris, and world-class luxury experiences.',
    badge: 'International',
    badgeColor: 'teal' as const,
  },
];

const tourTypes = [
  { icon: '💑', label: 'Couple Tours', path: '/categories' },
  { icon: '👨‍👩‍👧‍👦', label: 'Family Tours', path: '/categories' },
  { icon: '👥', label: 'Group Tours', path: '/categories' },
  { icon: '🏔️', label: 'Adventure Tours', path: '/categories' },
  { icon: '💍', label: 'Honeymoon', path: '/categories' },
];

const stats = [
  { icon: <Users size={28} />, value: '5000+', label: 'Happy Travelers' },
  { icon: <Globe size={28} />, value: '20+', label: 'Destinations' },
  { icon: <Star size={28} />, value: '10+', label: 'Years Experience' },
  { icon: <Award size={28} />, value: '100%', label: 'Satisfaction' },
];

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Stats Bar */}
      <section className="bg-teal-dark text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center text-gold mb-2">{stat.icon}</div>
                <div className="font-heading font-bold text-3xl text-gold">{stat.value}</div>
                <div className="font-body text-sm text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase">
                About Us
              </span>
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mt-2 mb-6 leading-tight">
                Your Trusted Travel Partner Since Day One
              </h2>
              <div className="section-divider w-16 mb-6 rounded-full" />
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-4">
                Welcome to <strong className="text-teal-dark">Alpha Omega Travels</strong>, your premier travel agency 
                based in Pradhikaran Nigdi, Pune. We specialize in crafting unforgettable travel experiences 
                tailored to every kind of traveler — from romantic couples to adventurous families and large groups.
              </p>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-4">
                With deep expertise in domestic destinations like <strong>Goa</strong> (our specialty!), 
                <strong> Kashmir</strong>, <strong>Shimla</strong>, <strong>Kullu Manali</strong>, and South India's 
                gems, as well as international tours to <strong>Dubai</strong>, <strong>Maldives</strong>, <strong>Bali</strong>, 
                <strong> Singapore</strong>, <strong>Thailand</strong>, and more — we ensure every journey is seamless and memorable.
              </p>
              {/* Economy to Ultra Luxury callout */}
              <div className="flex items-center gap-3 bg-white border border-gold/30 rounded-2xl px-5 py-3 mb-6 shadow-sm">
                <span className="text-2xl">👑</span>
                <div>
                  <div className="font-heading font-semibold text-foreground text-sm">
                    All Categories Available
                  </div>
                  <div className="font-body text-xs text-muted-foreground">
                    Economy · Deluxe · Premium · Ultra Luxury — a package for every budget
                  </div>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 gold-gradient text-white font-body font-semibold rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                Get in Touch <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-card-hover">
                <img
                  src={IMAGES.goa}
                  alt="Goa Beach"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card p-5 border border-gold/20">
                <div className="font-heading font-bold text-2xl text-gold">Goa</div>
                <div className="font-body text-sm text-muted-foreground">Our Specialty Destination</div>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase">
              Top Picks
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mt-2 mb-4">
              Featured Destinations
            </h2>
            <div className="section-divider w-16 mx-auto mb-4 rounded-full" />
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              Handpicked destinations that promise extraordinary experiences and lifelong memories.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.name} {...dest} />
            ))}
          </div>
          <div className="text-center mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/domestic"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-teal text-teal font-body font-semibold rounded-full hover:bg-teal hover:text-white transition-all duration-200"
            >
              All Domestic Tours <ArrowRight size={16} />
            </Link>
            <Link
              to="/international"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gold text-gold font-body font-semibold rounded-full hover:bg-gold hover:text-white transition-all duration-200"
            >
              International Tours <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Tour Types */}
      <section className="py-20 bg-teal-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase">
              Tour Packages
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mt-2 mb-4">
              Tours for Every Traveler
            </h2>
            <div className="section-divider w-16 mx-auto mb-4 rounded-full" />
            <p className="font-body text-white/70 max-w-xl mx-auto">
              Whether you're a couple seeking romance or a family craving adventure, we have the perfect package — from Economy to Ultra Luxury.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {tourTypes.map((type) => (
              <Link
                key={type.label}
                to={type.path}
                className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-gold/20 hover:border-gold/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl mb-3">{type.icon}</div>
                <div className="font-body text-sm font-semibold text-white group-hover:text-gold transition-colors">
                  {type.label}
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 px-8 py-3.5 gold-gradient text-white font-body font-semibold rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              View All Packages <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-4xl text-foreground mb-4">
            Ready to Start Your Adventure?
          </h2>
          <p className="font-body text-muted-foreground mb-8 text-lg">
            Contact us today and let our travel experts craft your dream itinerary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+917757903972"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 gold-gradient text-white font-body font-semibold rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              📞 Call Us Now
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-teal text-white font-body font-semibold rounded-full hover:bg-teal-dark hover:-translate-y-0.5 transition-all duration-200"
            >
              Send an Inquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
