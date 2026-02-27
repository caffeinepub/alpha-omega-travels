import { Link } from '@tanstack/react-router';
import { MapPin, Star, Utensils, Train, Hotel, Calendar, ArrowLeft } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';
import { IMAGES } from '../../constants/images';

const attractions = [
  {
    name: 'Burj Khalifa',
    description: "The world's tallest building at 828 meters. The observation decks on floors 124 and 148 offer unparalleled views of Dubai's skyline, desert, and the Arabian Gulf. Entry: approx. ₹2,500 per person (At the Top, floor 124).",
    image: IMAGES.dubaiBurjKhalifa,
    location: 'Downtown Dubai',
  },
  {
    name: 'Dubai Mall',
    description: "The world's largest shopping mall with over 1,200 stores, an indoor ice rink, the Dubai Aquarium, a dinosaur skeleton, and the spectacular Dubai Fountain show. Entry: Free (aquarium tickets approx. ₹1,800 per person).",
    image: IMAGES.dubaiDubaiMall,
    location: 'Downtown Dubai',
  },
  {
    name: 'Palm Jumeirah',
    description: "The iconic palm-shaped artificial island featuring luxury hotels, residences, and the Atlantis resort. The Palm Monorail and Aquaventure Waterpark are highlights. Entry: Free to explore; Aquaventure approx. ₹5,500 per person.",
    image: IMAGES.dubaiPalmJumeirah,
    location: 'Palm Jumeirah',
  },
  {
    name: 'Desert Safari',
    description: "An exhilarating adventure into the Arabian Desert with dune bashing, camel riding, sandboarding, and a traditional Bedouin camp dinner under the stars. Entry: approx. ₹3,500 per person (evening safari with dinner).",
    image: IMAGES.dubaiDesertSafari,
    location: 'Dubai Desert',
  },
  {
    name: 'Dubai Frame',
    description: "A 150-meter tall picture frame-shaped structure offering views of old and new Dubai from its glass-floored sky bridge. A unique architectural landmark connecting past and present. Entry: approx. ₹1,200 per person.",
    image: IMAGES.dubaiFrame,
    location: 'Zabeel Park',
  },
  {
    name: 'Gold Souk',
    description: "Dubai's legendary gold market in Deira, glittering with thousands of gold, diamond, and gemstone jewelry pieces. One of the largest gold markets in the world with over 300 retailers. Entry: Free.",
    image: IMAGES.dubaiGoldSouk,
    location: 'Deira',
  },
  {
    name: 'Burj Al Arab',
    description: "The world's most iconic luxury hotel, built on its own artificial island and shaped like a billowing sail. Visitors can enjoy afternoon tea or dining experiences inside. Entry: approx. ₹8,000 per person (minimum spend for non-guests).",
    image: IMAGES.dubaiBurjAlArab,
    location: 'Jumeirah',
  },
  {
    name: 'Dubai Creek',
    description: "The historic heart of Dubai with traditional abra (water taxi) rides across the creek, the glittering Gold Souk, and the aromatic Spice Souk. A charming window into old Dubai's trading heritage. Entry: Free; Abra ride approx. ₹25 per person.",
    image: IMAGES.dubaiCreek,
    location: 'Deira',
  },
  {
    name: 'Dubai Miracle Garden',
    description: "The world's largest natural flower garden featuring over 150 million flowers arranged in stunning sculptures, archways, and themed displays including a life-size Emirates A380. Entry: approx. ₹1,500 per person.",
    image: IMAGES.dubaiMiracleGarden,
    location: 'Al Barsha South',
  },
  {
    name: 'Atlantis The Palm',
    description: "The iconic resort on Palm Jumeirah featuring Aquaventure Waterpark with thrilling slides, The Lost Chambers Aquarium with 65,000 marine animals, and world-class dining. Entry: Aquaventure approx. ₹5,500 per person.",
    image: IMAGES.dubaiAtlantisPalm,
    location: 'Palm Jumeirah',
  },
];

const hotels = [
  {
    name: 'Ibis Dubai Mall of the Emirates',
    category: 'Budget',
    price: '₹4,000 – ₹7,000/night',
    description: 'Clean, modern budget hotel with easy access to the Mall of the Emirates and Dubai Metro. Great value for Dubai standards.',
    rating: 4.0,
  },
  {
    name: 'Rove Downtown Dubai',
    category: 'Mid-Range',
    price: '₹8,000 – ₹14,000/night',
    description: 'A trendy, design-forward hotel near the Burj Khalifa with a rooftop pool, co-working spaces, and a vibrant social atmosphere.',
    rating: 4.4,
  },
  {
    name: 'Marriott Hotel Al Jaddaf',
    category: 'Superior',
    price: '₹15,000 – ₹25,000/night',
    description: 'Upscale hotel with stunning creek views, multiple dining options, a large pool, and excellent connectivity to Dubai Metro.',
    rating: 4.6,
  },
  {
    name: 'Atlantis The Palm',
    category: 'Deluxe',
    price: '₹35,000 – ₹80,000/night',
    description: 'The iconic resort on Palm Jumeirah with Aquaventure Waterpark, The Lost Chambers Aquarium, and world-class dining by celebrity chefs.',
    rating: 4.7,
  },
  {
    name: 'Burj Al Arab Jumeirah',
    category: '5-Star Ultra Luxury',
    price: '₹1,50,000 – ₹5,00,000/night',
    description: "The world's most luxurious hotel, built on its own artificial island. All-suite hotel with butler service, helicopter transfers, and unmatched opulence.",
    rating: 5.0,
  },
];

const foods = [
  { name: 'Al Harees', description: 'A traditional Emirati dish of slow-cooked wheat and meat, especially popular during Ramadan. A taste of authentic local cuisine.' },
  { name: 'Shawarma', description: "Dubai's beloved street food — spiced meat wrapped in flatbread with garlic sauce and pickles. Available at countless shawarma stalls citywide." },
  { name: 'Mezze Platter', description: 'A spread of Middle Eastern appetizers including hummus, baba ganoush, tabbouleh, and falafel. Perfect for sharing at Lebanese restaurants.' },
  { name: 'Camel Milk Ice Cream', description: 'A unique Dubai experience — ice cream made from camel milk with flavors like saffron, dates, and rose water. Available at Camelicious outlets.' },
  { name: 'Seafood at Dubai Fish Market', description: 'Select fresh seafood at the market and have it cooked to your preference at the adjacent restaurant. An authentic local dining experience.' },
  { name: 'Brunch at Five-Star Hotels', description: "Dubai's legendary Friday brunches at luxury hotels offer unlimited food and beverages with live entertainment. A quintessential Dubai experience." },
  { name: 'Luqaimat', description: 'Traditional Emirati sweet dumplings drizzled with date syrup and sesame seeds. A popular street snack during festivals and markets.' },
];

const transport = [
  { mode: 'Dubai Metro', description: 'A modern, driverless metro system with two lines covering major attractions and shopping malls. The Nol card works on metro, buses, and water buses.' },
  { mode: 'Dubai Tram', description: 'Connects Dubai Marina and JBR area, integrating with the Metro at two stations. Convenient for exploring the Marina district.' },
  { mode: 'Taxis', description: 'Metered taxis are plentiful and affordable by international standards. Dubai Taxi Corporation (DTC) taxis are reliable and air-conditioned.' },
  { mode: 'Uber & Careem', description: 'Both ride-hailing apps operate in Dubai. Careem is the regional app while Uber is also widely available. Convenient for door-to-door travel.' },
  { mode: 'Abra (Water Taxi)', description: 'Traditional wooden boats crossing Dubai Creek between Deira and Bur Dubai for just AED 1. A charming and authentic way to experience old Dubai.' },
  { mode: 'Rental Cars', description: 'Well-maintained roads and clear signage make driving easy. International driving licenses are accepted. Parking is generally available at malls.' },
];

export default function Dubai() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('/assets/generated/dubai-attractions.dim_1200x600.png')` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">City of Gold</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">Dubai</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">Where luxury meets tradition in the most glamorous city on Earth</p>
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
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">November – February ❄️</h3>
            <p className="text-muted-foreground leading-relaxed">The best time to visit with pleasant temperatures between 14–24°C. Perfect for outdoor activities, beach visits, and desert safaris. Dubai Shopping Festival (December–January) adds extra excitement.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-teal">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">March – April 🌤️</h3>
            <p className="text-muted-foreground leading-relaxed">Warm but comfortable spring weather before the summer heat sets in. Good time for outdoor exploration with temperatures around 25–35°C. Dubai Food Festival takes place in March.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-muted-foreground">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">May – September ☀️</h3>
            <p className="text-muted-foreground leading-relaxed">Extremely hot with temperatures reaching 40–48°C. However, indoor attractions, world-class malls, and significantly lower hotel rates make it attractive for budget travelers.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-blue-400">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Ramadan Season 🌙</h3>
            <p className="text-muted-foreground leading-relaxed">A unique cultural experience with special Iftar dinners, Ramadan tents, and a festive atmosphere. Many restaurants offer special Ramadan menus. Respectful dress and behavior are expected.</p>
          </div>
        </div>
      </section>

      <DestinationContactCTA destination="Dubai" />
    </div>
  );
}
