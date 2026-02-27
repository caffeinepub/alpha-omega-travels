import { Link } from '@tanstack/react-router';
import { MapPin, Star, Clock, Users, Plane, ArrowRight, Crown } from 'lucide-react';
import { IMAGES } from '../constants/images';

const specialtyDestinations = [
  {
    name: 'Japan',
    tagline: 'Land of the Rising Sun',
    image: IMAGES.japanAttractions,
    description: 'Experience the perfect blend of ancient traditions and ultra-modern technology. From the neon-lit streets of Tokyo to the serene temples of Kyoto, Japan offers an unparalleled cultural journey.',
    highlights: ['Mount Fuji', 'Kyoto Temples', 'Tokyo Shibuya', 'Osaka Street Food', 'Hiroshima Peace Park'],
    duration: '7-14 Days',
    groupSize: '2-20 People',
    rating: 4.9,
    href: '/destinations/japan',
  },
  {
    name: 'Singapore',
    tagline: 'The Lion City',
    image: IMAGES.singaporeAttractions,
    description: 'A dazzling city-state where futuristic architecture meets lush greenery. Explore Gardens by the Bay, indulge in world-class cuisine, and experience the vibrant multicultural heritage.',
    highlights: ['Marina Bay Sands', 'Gardens by the Bay', 'Sentosa Island', 'Chinatown', 'Universal Studios'],
    duration: '4-7 Days',
    groupSize: '2-30 People',
    rating: 4.8,
    href: '/destinations/singapore',
  },
  {
    name: 'Hong Kong',
    tagline: 'Pearl of the Orient',
    image: IMAGES.hongkongAttractions,
    description: 'A breathtaking skyline, vibrant street markets, and a unique fusion of Eastern and Western cultures. Hong Kong is a city that never sleeps, offering endless adventures.',
    highlights: ['Victoria Peak', 'Tsim Sha Tsui', 'Lantau Island', 'Temple Street Night Market', 'Ocean Park'],
    duration: '4-7 Days',
    groupSize: '2-25 People',
    rating: 4.7,
    href: '/destinations/hong-kong',
  },
];

const allDestinations = [
  { name: 'Singapore', image: IMAGES.singapore, description: 'Futuristic city-state with stunning architecture and diverse cuisine.', href: '/destinations/singapore', badge: 'Popular' },
  { name: 'Hong Kong', image: IMAGES.hongkong, description: 'Iconic skyline, vibrant markets, and rich cultural heritage.', href: '/destinations/hong-kong', badge: 'Trending' },
  { name: 'Japan', image: IMAGES.japan, description: 'Ancient temples, cherry blossoms, and cutting-edge technology.', href: '/destinations/japan', badge: 'Must Visit' },
  { name: 'Dubai', image: IMAGES.dubai, description: 'Luxury shopping, ultramodern architecture, and desert adventures.', href: '/destinations/dubai', badge: 'Luxury' },
  { name: 'Bangkok', image: IMAGES.bangkok, description: 'Ornate temples, vibrant street life, and world-famous cuisine.', href: '/destinations/bangkok', badge: 'Budget Friendly' },
  { name: 'Thailand', image: IMAGES.thailand, description: 'Tropical beaches, ancient ruins, and warm hospitality.', href: '/destinations/thailand', badge: 'Beach Paradise' },
  { name: 'Bali', image: IMAGES.bali, description: 'Spiritual retreats, terraced rice fields, and stunning sunsets.', href: '/destinations/bali', badge: 'Romantic' },
  { name: 'Maldives', image: IMAGES.maldives, description: 'Crystal-clear lagoons, overwater bungalows, and pristine coral reefs.', href: '/destinations/maldives', badge: 'Luxury' },
  { name: 'Sri Lanka', image: IMAGES.srilanka, description: 'Ancient ruins, lush tea plantations, and golden beaches.', href: '/destinations/sri-lanka', badge: 'Hidden Gem' },
  { name: 'South Korea', image: IMAGES.southKorea, description: 'K-culture, historic palaces, and vibrant street food scenes.', href: '/destinations/south-korea', badge: 'Trending' },
];

export default function InternationalTours() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${IMAGES.japanAttractions}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/40 rounded-full px-4 py-2 mb-4">
            <Crown className="w-4 h-4 text-gold" />
            <span className="text-gold text-sm font-medium">Economy to Ultra-Luxury</span>
          </div>
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4">
            International Tours
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
            Explore the world's most captivating destinations with our expertly crafted international tour packages
          </p>
        </div>
      </section>

      {/* Specialty Destinations */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Destinations
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our most sought-after international destinations with comprehensive tour packages
          </p>
        </div>

        <div className="space-y-16">
          {specialtyDestinations.map((dest, index) => (
            <div
              key={dest.name}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
            >
              <div className="w-full lg:w-1/2 relative overflow-hidden rounded-2xl shadow-card group">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-72 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <Star className="w-4 h-4 text-gold fill-gold" />
                  <span className="text-white font-semibold">{dest.rating}</span>
                </div>
              </div>
              <div className="w-full lg:w-1/2 space-y-4">
                <div>
                  <p className="text-gold font-medium text-sm uppercase tracking-wider">{dest.tagline}</p>
                  <h3 className="font-heading text-3xl font-bold text-foreground mt-1">{dest.name}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{dest.description}</p>
                <div className="flex flex-wrap gap-2">
                  {dest.highlights.map((h) => (
                    <span key={h} className="bg-gold/10 text-gold border border-gold/20 rounded-full px-3 py-1 text-sm">
                      {h}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{dest.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{dest.groupSize}</span>
                  </div>
                </div>
                <Link
                  to={dest.href}
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
                >
                  Explore {dest.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* All Destinations Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              All International Destinations
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose from our wide range of international destinations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allDestinations.map((dest) => (
              <div
                key={dest.name}
                className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {dest.badge && (
                    <span className="absolute top-3 right-3 bg-gold text-white text-xs font-semibold px-2 py-1 rounded-full">
                      {dest.badge}
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white">
                    <MapPin className="w-3 h-3" />
                    <span className="text-sm font-medium">{dest.name}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{dest.description}</p>
                  <Link
                    to={dest.href}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200 text-sm"
                  >
                    <Plane className="w-4 h-4" />
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-teal to-teal-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Ready to Explore the World?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Contact our travel experts to plan your perfect international adventure
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-200 text-lg"
          >
            Plan My Trip
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
