import { Link } from '@tanstack/react-router';
import { MapPin, Star, Utensils, Train, Hotel, Calendar, ArrowLeft } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  {
    name: 'Victoria Harbour',
    description: "One of the world's most stunning natural harbours, offering breathtaking views of Hong Kong's iconic skyline. The nightly Symphony of Lights show illuminates the skyline spectacularly. Entry: Free.",
    image: '/assets/generated/hongkong-attraction-harbour.dim_800x500.png',
    location: 'Central/Tsim Sha Tsui',
  },
  {
    name: 'Victoria Peak',
    description: "Hong Kong's most famous viewpoint, offering panoramic 360° views of the city, harbour, and surrounding islands. The Peak Tram ride is an experience in itself. Entry: approx. ₹900 per person (Peak Tram round trip).",
    image: '/assets/generated/hongkong-attraction-peak.dim_800x500.png',
    location: 'Hong Kong Island',
  },
  {
    name: 'Tian Tan Big Buddha',
    description: "The world's largest seated outdoor bronze Buddha statue at 34 metres, located on Lantau Island. The cable car (Ngong Ping 360) ride offers stunning mountain and sea views. Entry: approx. ₹1,200 per person (cable car + monastery).",
    image: '/assets/generated/hongkong-attraction-bigbuddha.dim_800x500.png',
    location: 'Lantau Island',
  },
  {
    name: 'Temple Street Night Market',
    description: "Hong Kong's most famous night market, bustling with street food stalls, fortune tellers, Cantonese opera performers, and vendors selling clothing, electronics, and souvenirs. Entry: Free.",
    image: '/assets/generated/hongkong-attraction-templestreet.dim_800x500.png',
    location: 'Yau Ma Tei, Kowloon',
  },
  {
    name: 'Wong Tai Sin Temple',
    description: 'A magnificent Taoist temple complex famous for its fortune-telling and wish-granting powers. Thousands of devotees visit daily to pray and consult fortune sticks. Entry: Free (small donation appreciated).',
    image: '/assets/generated/hongkong-attraction-wongtaisin.dim_800x500.png',
    location: 'Wong Tai Sin, Kowloon',
  },
  {
    name: 'Hong Kong Disneyland',
    description: "One of Asia's most beloved theme parks featuring classic Disney attractions, themed lands, and spectacular parades and fireworks shows. Entry: approx. ₹6,500 per person (1-day ticket).",
    image: '/assets/generated/hongkong-attraction-disneyland.dim_800x500.png',
    location: 'Lantau Island',
  },
  {
    name: 'Star Ferry',
    description: "An iconic Hong Kong institution since 1888, the Star Ferry offers a scenic 10-minute harbour crossing between Kowloon and Hong Kong Island. Entry: approx. ₹20 per person (one of the world's best value rides).",
    image: '/assets/generated/hongkong-attraction-starferry.dim_800x500.png',
    location: 'Central / Tsim Sha Tsui',
  },
  {
    name: 'Mong Kok Markets',
    description: "Hong Kong's most densely populated district, home to the Ladies' Market, Flower Market, Bird Garden, and Goldfish Market. A sensory overload of sights, sounds, and bargains. Entry: Free.",
    image: '/assets/generated/hongkong-attraction-mongkok.dim_800x500.png',
    location: 'Mong Kok, Kowloon',
  },
  {
    name: 'Ocean Park',
    description: "Hong Kong's beloved marine-themed amusement park featuring giant pandas, marine life exhibits, thrilling roller coasters, and a spectacular cable car ride. Entry: approx. ₹5,200 per person.",
    image: '/assets/generated/hongkong-attraction-oceanpark.dim_800x500.png',
    location: 'Aberdeen, Hong Kong Island',
  },
  {
    name: 'Neon Lights of Kowloon',
    description: "Experience the legendary neon-lit streets of Kowloon — Nathan Road, Tsim Sha Tsui, and Jordan — a dazzling spectacle of signs, shops, and street life that defines Hong Kong's urban energy. Entry: Free.",
    image: '/assets/generated/hongkong-attraction-neon.dim_800x500.png',
    location: 'Kowloon',
  },
];

const hotels = [
  {
    name: 'Chungking Mansions Guesthouses',
    category: 'Budget',
    price: '₹1,800 – ₹3,500/night',
    description: "Hong Kong's most famous budget accommodation hub, offering basic guesthouses with a multicultural atmosphere in the heart of Tsim Sha Tsui. 2 min walk / 0.1 km from Tsim Sha Tsui MTR Station (Tsuen Wan Line).",
    rating: 3.5,
    image: '/assets/generated/hongkong-hotel-budget.dim_800x500.png',
  },
  {
    name: 'Ibis Hong Kong Central & Sheung Wan',
    category: 'Mid-Range',
    price: '₹5,000 – ₹9,000/night',
    description: 'A reliable mid-range option with modern rooms, excellent central location, and easy access to Hong Kong Island attractions and dining. 4 min walk / 0.3 km from Sheung Wan MTR Station (Island Line).',
    rating: 4.2,
    image: '/assets/generated/hongkong-hotel-midrange.dim_800x500.png',
  },
  {
    name: 'Hotel ICON',
    category: 'Superior',
    price: '₹12,000 – ₹20,000/night',
    description: "A design-forward hotel in Tsim Sha Tsui with stunning harbour views, a rooftop pool, and the award-winning Above & Beyond restaurant. 5 min walk / 0.4 km from Hung Hom MTR Station (East Rail Line).",
    rating: 4.6,
    image: '/assets/generated/hongkong-hotel-superior.dim_800x500.png',
  },
  {
    name: 'The Peninsula Hong Kong',
    category: 'Deluxe',
    price: '₹35,000 – ₹70,000/night',
    description: "The 'Grande Dame of the Far East' — a legendary 1928 colonial hotel offering impeccable service, Rolls-Royce fleet transfers, and iconic afternoon tea. 4 min walk / 0.3 km from Tsim Sha Tsui MTR Station (Tsuen Wan Line).",
    rating: 4.9,
    image: '/assets/generated/hongkong-hotel-deluxe.dim_800x500.png',
  },
  {
    name: 'Four Seasons Hotel Hong Kong',
    category: '5-Star Luxury',
    price: '₹50,000 – ₹1,40,000/night',
    description: 'Perched above the IFC Mall with breathtaking harbour views, two Michelin-starred restaurants, and an extraordinary spa. 2 min walk / 0.1 km from Hong Kong MTR Station (Airport Express/Tung Chung Line).',
    rating: 4.9,
    image: '/assets/generated/hongkong-hotel-5star.dim_800x500.png',
  },
];

const foods = [
  { name: 'Dim Sum', description: "Hong Kong's most beloved culinary tradition — steamed and fried dumplings, buns, and small dishes served with tea (yum cha). Best at traditional teahouses." },
  { name: 'Roast Goose', description: "A Hong Kong specialty — whole goose roasted to crispy perfection with a rich, savory glaze. Yung Kee Restaurant is the most famous purveyor." },
  { name: 'Egg Waffles (Gai Daan Jai)', description: "Hong Kong's iconic street snack — bubble-shaped waffles with a crispy exterior and soft, eggy interior. Available at street stalls throughout the city." },
  { name: 'Wonton Noodle Soup', description: 'Delicate shrimp wontons in a clear, flavourful broth with thin egg noodles. A quintessential Hong Kong comfort food found at noodle shops.' },
  { name: 'Milk Tea (Pantyhose Tea)', description: "Hong Kong-style milk tea brewed with a blend of black teas and evaporated milk, strained through a silk stocking filter for a silky smooth texture." },
  { name: 'Pineapple Bun (Bo Lo Bao)', description: "A beloved Hong Kong bakery staple — a sweet bun with a crumbly, sugar-glazed top (no actual pineapple). Best enjoyed warm with a slab of butter." },
  { name: 'Seafood at Lei Yue Mun', description: "Choose your fresh seafood from the market stalls and have it cooked to order at adjacent restaurants. An authentic Hong Kong seafood experience." },
];

const transport = [
  { mode: 'MTR (Mass Transit Railway)', description: "Hong Kong's world-class metro system — clean, efficient, and covering all major districts. The Octopus card works across all public transport." },
  { mode: 'Star Ferry', description: 'The iconic harbour ferry connecting Hong Kong Island and Kowloon. A scenic and affordable way to cross the harbour with stunning skyline views.' },
  { mode: 'Trams (Ding Ding)', description: "Hong Kong Island's historic double-decker trams running along the northern shore. One of the world's cheapest and most charming ways to explore the city." },
  { mode: 'Buses & Minibuses', description: 'Extensive double-decker bus network covering all areas. Green minibuses serve fixed routes; red minibuses are more flexible.' },
  { mode: 'Airport Express', description: 'A dedicated high-speed rail link connecting Hong Kong International Airport to the city centre in just 24 minutes.' },
  { mode: 'Taxis', description: 'Urban taxis (red), New Territories taxis (green), and Lantau taxis (blue) serve different areas. Metered and generally affordable.' },
];

export default function HongKong() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/assets/generated/hongkong-attractions.dim_1200x600.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">Pearl of the Orient</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">Hong Kong</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">Where East meets West in a dazzling fusion of skyscrapers, ancient temples, and world-class cuisine</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link to="/international" className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to International Tours
        </Link>
      </div>

      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
          <MapPin className="w-7 h-7 text-gold" /> Top Attractions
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
              <div key={h.name} className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-lg transition-all duration-300">
                <img src={h.image} alt={h.name} className="w-full h-44 object-cover" />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-gold/10 text-gold-dark border border-gold/20 rounded-full px-3 py-1 text-xs font-semibold">{h.category}</span>
                    <div className="flex items-center gap-1"><Star className="w-4 h-4 text-gold fill-gold" /><span className="text-sm font-medium">{h.rating}</span></div>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-2">{h.name}</h3>
                  <p className="text-gold font-semibold text-sm mb-2">{h.price}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{h.description}</p>
                </div>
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
            <Train className="w-7 h-7 text-gold" /> Getting Around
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
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Autumn (October – December) 🍂</h3>
            <p className="text-muted-foreground leading-relaxed">The best time to visit Hong Kong — cool, dry weather with clear skies perfect for harbour views and outdoor sightseeing. The Hong Kong Wine & Dine Festival and Christmas festivities add to the charm.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-teal">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Spring (March – May) 🌸</h3>
            <p className="text-muted-foreground leading-relaxed">Mild temperatures and blooming flowers make spring pleasant for exploring. Chinese New Year (Jan/Feb) brings spectacular fireworks and dragon dances. Humidity begins to rise towards May.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-muted-foreground">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Summer (June – September) 🌧️</h3>
            <p className="text-muted-foreground leading-relaxed">Hot, humid, and typhoon season. However, summer brings the Dragon Boat Festival and vibrant nightlife. Most attractions are air-conditioned, making indoor activities comfortable despite the heat.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-blue-400">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Winter (January – February) ❄️</h3>
            <p className="text-muted-foreground leading-relaxed">Cool and dry with temperatures around 15–20°C — comfortable for sightseeing without heavy clothing. Chinese New Year transforms the city with lanterns, flower markets, and spectacular fireworks over Victoria Harbour.</p>
          </div>
        </div>
      </section>

      <DestinationContactCTA destination="Hong Kong" />
    </div>
  );
}
