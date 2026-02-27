import { IMAGES } from '../constants/images';
import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    image: IMAGES.coupleTours,
    name: 'Couple Tours',
    icon: '💑',
    description:
      'Romantic getaways designed for two — intimate beach resorts, candlelit dinners, scenic hill stations, and private experiences that bring couples closer.',
    highlights: ['Private transfers', 'Romantic dinners', 'Couple spa packages', 'Scenic viewpoints'],
  },
  {
    image: IMAGES.familyTours,
    name: 'Family Tours',
    icon: '👨‍👩‍👧‍👦',
    description:
      'Fun-filled adventures for the whole family — kid-friendly activities, comfortable accommodations, and itineraries that create lasting memories for all ages.',
    highlights: ['Kid-friendly activities', 'Family rooms', 'Theme parks', 'Cultural experiences'],
  },
  {
    image: IMAGES.groupTours,
    name: 'Group Tours',
    icon: '👥',
    description:
      'Exciting journeys with friends or colleagues — group discounts, coordinated logistics, team-building activities, and shared experiences that bond people together.',
    highlights: ['Group discounts', 'Coordinated logistics', 'Team activities', 'Flexible itineraries'],
  },
  {
    image: IMAGES.adventureTours,
    name: 'Adventure Tours',
    icon: '🏔️',
    description:
      "Thrilling experiences for the bold — trekking, river rafting, paragliding, camping under the stars, and conquering nature's most breathtaking landscapes.",
    highlights: ['Trekking expeditions', 'River rafting', 'Paragliding', 'Camping experiences'],
  },
  {
    image: IMAGES.honeymoonPackages,
    name: 'Honeymoon Packages',
    icon: '💍',
    description:
      'Begin your forever with the perfect honeymoon — luxurious resorts, private beach dinners, couple spa treatments, and destinations that set the mood for romance.',
    highlights: ['Luxury resorts', 'Private beach dinners', 'Couple spa', 'Surprise arrangements'],
  },
];

const luxuryTiers = [
  { tier: 'Economy', icon: '🌿', desc: 'Comfortable stays & great value' },
  { tier: 'Deluxe', icon: '⭐', desc: 'Enhanced comfort & amenities' },
  { tier: 'Premium', icon: '💎', desc: 'Superior hotels & experiences' },
  { tier: 'Ultra Luxury', icon: '👑', desc: '5-star resorts & exclusive perks' },
];

export default function TourCategories() {
  return (
    <>
      {/* Page Hero */}
      <section
        className="relative py-24 flex items-center justify-center"
        style={{
          backgroundImage: `url(${IMAGES.coupleTours})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4">
          <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase">
            For Every Traveler
          </span>
          <h1 className="font-heading font-black text-5xl md:text-6xl text-white mt-2 mb-4 drop-shadow-lg">
            Tour Packages
          </h1>
          <div className="w-20 h-1 gold-gradient mx-auto mb-4 rounded-full" />
          <p className="font-body text-lg text-white/85 max-w-xl mx-auto">
            Tailored travel experiences for couples, families, groups, adventurers, and honeymooners.
          </p>
        </div>
      </section>

      {/* Economy to Ultra Luxury Banner */}
      <section className="py-10 bg-cream border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase">
              All Budget Ranges
            </span>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mt-1">
              Packages from Economy to Ultra Luxury
            </h2>
            <p className="font-body text-muted-foreground mt-2 max-w-lg mx-auto text-sm">
              Whatever your budget, we have the perfect package. Choose from our four tiers designed to deliver exceptional value at every level.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {luxuryTiers.map((tier) => (
              <div
                key={tier.tier}
                className="bg-white rounded-2xl border border-gold/25 shadow-card p-5 text-center hover:border-gold/60 hover:shadow-card-hover transition-all duration-200"
              >
                <div className="text-3xl mb-2">{tier.icon}</div>
                <div className="font-heading font-bold text-foreground text-base mb-1">{tier.tier}</div>
                <div className="font-body text-xs text-muted-foreground">{tier.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {categories.map((cat, idx) => (
              <div
                key={cat.name}
                className={`rounded-3xl overflow-hidden shadow-card border border-border grid grid-cols-1 md:grid-cols-2 ${
                  idx % 2 === 1 ? 'md:grid-flow-dense' : ''
                }`}
              >
                <div className={`relative h-72 md:h-96 ${idx % 2 === 1 ? 'md:col-start-2' : ''}`}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 gold-gradient text-white px-4 py-1.5 rounded-full font-body text-sm font-bold shadow-gold">
                    {cat.icon} {cat.name}
                  </div>
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center bg-card">
                  <h2 className="font-heading font-bold text-3xl text-foreground mb-4">
                    {cat.name}
                  </h2>
                  <p className="font-body text-muted-foreground leading-relaxed mb-6">
                    {cat.description}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {cat.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 font-body text-sm text-foreground">
                        <span className="w-5 h-5 rounded-full gold-gradient flex items-center justify-center text-white text-xs shrink-0">
                          ✓
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 gold-gradient text-white font-body font-semibold rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 w-fit"
                  >
                    Enquire Now <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="font-body text-muted-foreground mb-4 text-lg">
              Not sure which package suits you best?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-teal text-white font-body font-semibold rounded-full hover:bg-teal-dark hover:-translate-y-0.5 transition-all duration-200"
            >
              Talk to Our Travel Expert <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
