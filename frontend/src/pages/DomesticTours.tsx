import DestinationCard from '../components/DestinationCard';
import { IMAGES } from '../constants/images';
import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

const domesticDestinations = [
  {
    image: IMAGES.goa,
    name: 'Goa',
    description:
      "India's beach paradise — golden sands, turquoise waters, vibrant nightlife, and rich Portuguese heritage. Our signature specialty destination!",
    badge: '⭐ Our Specialty',
    badgeColor: 'gold' as const,
  },
  {
    image: IMAGES.kashmir,
    name: 'Kashmir',
    description:
      'The crown jewel of India — Dal Lake houseboats, Mughal gardens, Gulmarg ski slopes, and breathtaking Himalayan vistas.',
    badge: 'Must Visit',
    badgeColor: 'teal' as const,
  },
  {
    image: IMAGES.shimla,
    name: 'Shimla',
    description:
      'The Queen of Hills — colonial architecture, snow-covered peaks, the famous toy train, and cool mountain air year-round.',
  },
  {
    image: IMAGES.kulluManali,
    name: 'Kullu Manali',
    description:
      'Adventure capital of the Himalayas — river rafting, paragliding, Rohtang Pass, and lush green valleys.',
  },
  {
    image: IMAGES.chandigarh,
    name: 'Chandigarh',
    description:
      "India's most planned city — the iconic Rock Garden, Sukhna Lake, Rose Garden, and vibrant Sector 17 market.",
  },
  {
    image: IMAGES.delhi,
    name: 'Delhi',
    description:
      "India's capital — India Gate, Red Fort, Qutub Minar, Humayun's Tomb, and the bustling Chandni Chowk bazaar.",
  },
  {
    image: IMAGES.bangalore,
    name: 'Bangalore',
    description:
      'The Garden City and Silicon Valley of India — Lalbagh, Cubbon Park, vibrant food scene, and modern culture.',
  },
  {
    image: IMAGES.mysore,
    name: 'Mysore',
    description:
      'The City of Palaces — the magnificent Mysore Palace, Chamundi Hills, Brindavan Gardens, and the famous Dasara festival.',
  },
  {
    image: IMAGES.ooty,
    name: 'Ooty',
    description:
      'The Queen of Hill Stations — rolling tea plantations, Nilgiri Mountain Railway, Ooty Lake, and misty valleys.',
  },
  {
    image: IMAGES.kodaikanal,
    name: 'Kodaikanal',
    description:
      "The Princess of Hill Stations — Kodai Lake, Coaker's Walk, Silver Cascade Falls, and enchanting pine forests.",
  },
];

export default function DomesticTours() {
  return (
    <>
      <section
        className="relative py-24 flex items-center justify-center"
        style={{
          backgroundImage: `url(${IMAGES.kashmir})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4">
          <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase">
            Explore India
          </span>
          <h1 className="font-heading font-black text-5xl md:text-6xl text-white mt-2 mb-4 drop-shadow-lg">
            Domestic Tours
          </h1>
          <div className="w-20 h-1 gold-gradient mx-auto mb-4 rounded-full" />
          <p className="font-body text-lg text-white/85 max-w-xl mx-auto">
            From the Himalayas to the beaches — discover the incredible diversity of India with our curated tours.
          </p>
          {/* Economy to Ultra Luxury badge */}
          <div className="mt-5 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-gold/50 rounded-full px-5 py-2">
            <span className="text-gold text-base">✦</span>
            <span className="font-body text-sm font-semibold text-white tracking-wide">
              Economy · Deluxe · Premium · Ultra Luxury — All Categories Available
            </span>
            <span className="text-gold text-base">✦</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Goa Specialty Highlight */}
          <div className="mb-12 rounded-3xl overflow-hidden shadow-card-hover border border-gold/30 bg-gradient-to-r from-amber-50 to-orange-50">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative h-64 md:h-auto">
                <img
                  src={IMAGES.goa}
                  alt="Goa"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 gold-gradient text-white px-4 py-1.5 rounded-full font-body text-sm font-bold shadow-gold">
                  ⭐ Our Specialty
                </div>
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase mb-2">
                  Signature Destination
                </span>
                <h2 className="font-heading font-bold text-4xl text-foreground mb-4">
                  Goa — Our Pride
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-6">
                  Goa is our crown jewel. With years of expertise in Goa tours, we offer unmatched 
                  itineraries covering North Goa's vibrant beaches, South Goa's serene shores, 
                  heritage churches, spice plantations, and the best of Goan cuisine. 
                  Trust us to make your Goa trip truly extraordinary!
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 gold-gradient text-white font-body font-semibold rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 w-fit"
                >
                  Book Goa Tour <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          {/* All Destinations */}
          <div className="text-center mb-10">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-3">
              All Domestic Destinations
            </h2>
            <div className="section-divider w-16 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {domesticDestinations.map((dest) => (
              <DestinationCard key={dest.name} {...dest} />
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="font-body text-muted-foreground mb-4">
              Interested in any of these destinations?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 gold-gradient text-white font-body font-semibold rounded-full shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Enquire Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
