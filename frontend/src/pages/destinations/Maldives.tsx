import { Link } from '@tanstack/react-router';
import { MapPin, Star, Utensils, Ship, Hotel, Calendar, ArrowLeft, Waves } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  {
    name: 'Overwater Bungalows',
    description: 'The quintessential Maldives experience — luxurious villas built on stilts over the crystal-clear lagoon, with direct access to the ocean and stunning sunset views.',
    image: '/assets/generated/maldives-hero.dim_1200x600.png',
    location: 'Various Atolls',
  },
  {
    name: 'Coral Reef Snorkeling',
    description: 'Explore vibrant coral gardens teeming with colorful fish, sea turtles, and rays. The Maldives has some of the world\'s most pristine and biodiverse coral reefs.',
    image: '/assets/generated/maldives-coral-reef.dim_800x500.png',
    location: 'All Atolls',
  },
  {
    name: 'Malé City Tour',
    description: 'Explore the compact but vibrant capital city with the Grand Friday Mosque, the National Museum, colorful fish market, and the bustling local harbor.',
    image: '/assets/generated/maldives-male-city.dim_800x500.png',
    location: 'Malé',
  },
  {
    name: 'Whale Shark Encounters',
    description: 'South Ari Atoll is one of the best places in the world to swim alongside the gentle giants of the ocean — whale sharks. An unforgettable bucket-list experience.',
    image: '/assets/generated/maldives-attractions.dim_1200x600.png',
    location: 'South Ari Atoll',
  },
  {
    name: 'Dolphin Watching Cruises',
    description: 'Evening sunset cruises where pods of spinner dolphins leap and play alongside the boat. One of the most magical wildlife experiences in the Maldives.',
    image: '/assets/generated/maldives-hero.dim_1200x600.png',
    location: 'Various Atolls',
  },
  {
    name: 'Sandbank Picnics',
    description: 'Pristine white sandbanks emerging from the turquoise ocean, accessible only by boat. Perfect for private picnics, sunbathing, and photography.',
    image: '/assets/generated/maldives-hero.dim_1200x600.png',
    location: 'Various Atolls',
  },
  {
    name: 'Scuba Diving',
    description: 'World-class dive sites with hammerhead sharks, manta rays, and vibrant coral walls. The Maldives is consistently ranked among the top 5 dive destinations globally.',
    image: '/assets/generated/maldives-coral-reef.dim_800x500.png',
    location: 'All Atolls',
  },
  {
    name: 'Bioluminescent Beach',
    description: 'Vaadhoo Island\'s beach glows with blue bioluminescent plankton at night, creating a magical starry effect on the shoreline. A truly otherworldly experience.',
    image: '/assets/generated/maldives-hero.dim_1200x600.png',
    location: 'Vaadhoo Island, Raa Atoll',
  },
  {
    name: 'Local Island Visits',
    description: 'Experience authentic Maldivian culture by visiting local islands like Maafushi, Guraidhoo, and Thulusdhoo. Explore local markets, mosques, and traditional crafts.',
    image: '/assets/generated/maldives-male-city.dim_800x500.png',
    location: 'Kaafu Atoll',
  },
  {
    name: 'Underwater Restaurant',
    description: 'Dine surrounded by the ocean at Ithaa Undersea Restaurant at Conrad Maldives — the world\'s first all-glass undersea restaurant, 5 meters below the surface.',
    image: '/assets/generated/maldives-attractions.dim_1200x600.png',
    location: 'Rangali Island',
  },
  {
    name: 'Manta Ray Snorkeling',
    description: 'Hanifaru Bay in Baa Atoll is a UNESCO Biosphere Reserve and one of the world\'s best spots to snorkel with hundreds of manta rays feeding in the lagoon.',
    image: '/assets/generated/maldives-coral-reef.dim_800x500.png',
    location: 'Baa Atoll',
  },
];

const hotels = [
  {
    name: 'Maafushi Inn & Guesthouses',
    category: 'Budget Guesthouse',
    price: '₹3,000 – ₹6,000/night',
    description: 'Comfortable guesthouses on the local island of Maafushi, offering beach access, snorkeling trips, and a taste of local Maldivian life at affordable prices.',
    rating: 4.0,
  },
  {
    name: 'Cinnamon Hakuraa Huraa',
    category: 'Mid-Range Resort',
    price: '₹12,000 – ₹20,000/night',
    description: 'An all-inclusive resort on a private island with water sports, multiple restaurants, and comfortable beach and water villas at reasonable rates.',
    rating: 4.3,
  },
  {
    name: 'Meeru Maldives Resort Island',
    category: 'Superior Resort',
    price: '₹20,000 – ₹35,000/night',
    description: 'One of the largest resort islands with excellent facilities, a wide range of water sports, multiple dining options, and beautiful house reef snorkeling.',
    rating: 4.5,
  },
  {
    name: 'Kandima Maldives',
    category: 'Deluxe Resort',
    price: '₹35,000 – ₹60,000/night',
    description: 'A lifestyle resort on a 3 km island with a stunning infinity pool, water sports center, spa, and stylish aqua villas with private pools.',
    rating: 4.7,
  },
  {
    name: 'Soneva Jani',
    category: '5-Star Overwater Resort',
    price: '₹1,00,000 – ₹5,00,000/night',
    description: 'Ultra-luxury overwater villas with retractable roofs for stargazing, private pools, water slides, and the most exclusive service in the Maldives.',
    rating: 5.0,
  },
];

const foods = [
  { name: 'Mas Huni', description: 'The traditional Maldivian breakfast — shredded smoked tuna mixed with coconut, onion, and chili, served with flatbread (roshi). A must-try local dish.' },
  { name: 'Garudhiya', description: 'A clear tuna broth soup served with rice, lime, chili, and onion. The national dish of the Maldives, reflecting the islands\' deep connection to the sea.' },
  { name: 'Bis Keemiya', description: 'Maldivian samosas filled with tuna, egg, and cabbage. A popular street snack available at local tea shops (sai hotels) throughout the islands.' },
  { name: 'Fihunu Mas', description: 'Grilled fish marinated in a blend of chili, garlic, and spices. Fresh reef fish grilled over coconut husks is a staple of Maldivian cuisine.' },
  { name: 'Saagu Bondibai', description: 'A sweet sago pudding made with coconut milk, rose water, and cardamom. A traditional Maldivian dessert served at local celebrations.' },
  { name: 'Fresh Seafood Buffets', description: 'Resort buffets featuring freshly caught lobster, prawns, tuna, and reef fish prepared in various styles — grilled, curried, or in traditional Maldivian recipes.' },
];

const transport = [
  { mode: 'Seaplane Transfers', description: 'The most scenic way to reach remote atolls — Twin Otter seaplanes operated by Trans Maldivian Airways offer breathtaking aerial views of the atolls. Transfers cost $300–$600 per person.' },
  { mode: 'Speedboat Transfers', description: 'Fast and affordable transfers to resorts and local islands within 1–2 hours of Malé. Most resorts within North and South Malé Atolls use speedboats.' },
  { mode: 'Local Ferries', description: 'Government-operated ferries connecting inhabited islands at very low costs. Ideal for budget travelers visiting local islands. Schedules can be infrequent.' },
  { mode: 'Domestic Flights', description: 'Maldivian Airlines and FlyMe operate domestic flights to regional airports across the atolls, connecting to resorts in distant atolls like Addu and Haa Dhaalu.' },
  { mode: 'Dhoni Boat Rides', description: 'Traditional Maldivian wooden boats used for island hopping, fishing trips, snorkeling excursions, and sunset cruises. An authentic local experience.' },
  { mode: 'Resort Transfers', description: 'Most resorts arrange all transfers from Malé airport. Packages typically include seaplane or speedboat transfers as part of the resort booking.' },
];

export default function Maldives() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/assets/generated/maldives-hero.dim_1200x600.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">Paradise on Earth</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">Maldives</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">Crystal-clear lagoons, overwater bungalows, and the world's most pristine coral reefs</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link to="/international" className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to International Tours
        </Link>
      </div>

      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
          <Waves className="w-7 h-7 text-gold" /> Top Attractions & Experiences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((a) => (
            <div key={a.name} className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-lg transition-all duration-300 hover:-translate-y-1">
              <img src={a.image} alt={a.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <div className="flex items-center gap-1 text-gold text-xs mb-1"><MapPin className="w-3 h-3" />{a.location}</div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{a.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{a.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
            <Hotel className="w-7 h-7 text-gold" /> Where to Stay
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotels.map((h) => (
              <div key={h.name} className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-lg transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-gold/10 text-gold-dark border border-gold/20 rounded-full px-3 py-1 text-xs font-semibold">{h.category}</span>
                  <div className="flex items-center gap-1"><Star className="w-4 h-4 text-gold fill-gold" /><span className="text-sm font-medium">{h.rating}</span></div>
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{h.name}</h3>
                <p className="text-gold font-semibold text-sm mb-2">{h.price}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
          <Utensils className="w-7 h-7 text-gold" /> Food & Dining
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {foods.map((f) => (
            <div key={f.name} className="bg-card rounded-xl p-5 shadow-card flex gap-4">
              <div className="w-2 bg-gold rounded-full shrink-0" />
              <div>
                <h3 className="font-semibold text-foreground mb-1">{f.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
            <Ship className="w-7 h-7 text-gold" /> Getting Around
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {transport.map((t) => (
              <div key={t.mode} className="bg-card rounded-xl p-5 shadow-card">
                <h3 className="font-semibold text-gold mb-2">{t.mode}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{t.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
          <Calendar className="w-7 h-7 text-gold" /> Best Time to Visit
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-gold">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Dry Season: November – April ☀️</h3>
            <p className="text-muted-foreground leading-relaxed">The best time to visit with calm seas, clear skies, and excellent visibility for snorkeling and diving. December to March is peak season with the best weather. Ideal for water sports and beach activities.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-teal">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Shoulder Season: November & April 🌤️</h3>
            <p className="text-muted-foreground leading-relaxed">Transition months with good weather and slightly lower prices than peak season. November marks the start of the dry season while April is the last month before the monsoon arrives.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-muted-foreground">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Wet Season: May – October 🌧️</h3>
            <p className="text-muted-foreground leading-relaxed">The southwest monsoon brings rain and rougher seas, but the Maldives rarely experiences prolonged storms. Significantly lower hotel rates (up to 50% off) and fewer tourists make it attractive for budget travelers.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-blue-400">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Manta Ray Season: May – November 🐟</h3>
            <p className="text-muted-foreground leading-relaxed">Ironically, the wet season coincides with the best time to see manta rays at Hanifaru Bay (Baa Atoll). The plankton-rich waters attract hundreds of mantas, making it a world-class wildlife spectacle.</p>
          </div>
        </div>
      </section>

      <DestinationContactCTA destination="Maldives" />
    </div>
  );
}
