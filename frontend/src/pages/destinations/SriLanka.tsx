import { Link } from '@tanstack/react-router';
import { MapPin, Star, Utensils, Train, Hotel, Calendar, ArrowLeft, TreePine } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  {
    name: 'Sigiriya Rock Fortress',
    description: 'A UNESCO World Heritage Site — an ancient rock fortress rising 200 meters above the jungle. The 5th-century palace ruins, frescoes, and panoramic views are breathtaking.',
    image: '/assets/generated/srilanka-attractions.dim_1200x600.png',
    location: 'Sigiriya, Central Province',
  },
  {
    name: 'Temple of the Tooth (Kandy)',
    description: 'Sri Lanka\'s most sacred Buddhist site, housing a relic of the Buddha\'s tooth. The ornate temple complex on the shores of Kandy Lake is a masterpiece of Kandyan architecture.',
    image: '/assets/generated/srilanka-kandy.dim_800x500.png',
    location: 'Kandy',
  },
  {
    name: 'Nine Arch Bridge, Ella',
    description: 'A stunning colonial-era viaduct surrounded by lush tea plantations and jungle. The train crossing the bridge is one of Sri Lanka\'s most iconic and photographed moments.',
    image: '/assets/generated/srilanka-ella.dim_800x500.png',
    location: 'Ella, Uva Province',
  },
  {
    name: 'Galle Fort',
    description: 'A UNESCO World Heritage Site — a perfectly preserved Dutch colonial fort with cobblestone streets, boutique hotels, art galleries, and stunning ocean views from the ramparts.',
    image: '/assets/generated/srilanka-attractions.dim_1200x600.png',
    location: 'Galle, Southern Province',
  },
  {
    name: 'Colombo City Tour',
    description: 'Explore the vibrant capital with the Gangaramaya Temple, Pettah Market, Galle Face Green, the National Museum, and the colorful Viharamahadevi Park.',
    image: '/assets/generated/srilanka-attractions.dim_1200x600.png',
    location: 'Colombo',
  },
  {
    name: 'Yala National Park',
    description: 'Sri Lanka\'s most visited national park with the world\'s highest density of leopards. Also home to elephants, sloth bears, crocodiles, and hundreds of bird species.',
    image: '/assets/generated/srilanka-attractions.dim_1200x600.png',
    location: 'Southern Province',
  },
  {
    name: 'Trincomalee Beaches',
    description: 'Pristine beaches on the east coast with crystal-clear waters perfect for snorkeling and diving. Nilaveli and Uppuveli beaches are among Sri Lanka\'s most beautiful.',
    image: '/assets/generated/srilanka-attractions.dim_1200x600.png',
    location: 'Trincomalee, Eastern Province',
  },
  {
    name: 'Nuwara Eliya Tea Plantations',
    description: 'The "Little England" of Sri Lanka — a cool hill station surrounded by emerald tea estates. Visit a tea factory, walk through the plantations, and enjoy fresh Ceylon tea.',
    image: '/assets/generated/srilanka-ella.dim_800x500.png',
    location: 'Nuwara Eliya',
  },
  {
    name: 'Dambulla Cave Temple',
    description: 'A UNESCO World Heritage Site with five cave temples containing 153 Buddha statues and ancient murals covering 2,100 square meters of ceiling and walls.',
    image: '/assets/generated/srilanka-attractions.dim_1200x600.png',
    location: 'Dambulla, Central Province',
  },
  {
    name: 'Mirissa Whale Watching',
    description: 'One of the best places in the world to see blue whales — the largest animals on Earth. Sperm whales, dolphins, and flying fish are also commonly spotted.',
    image: '/assets/generated/srilanka-attractions.dim_1200x600.png',
    location: 'Mirissa, Southern Province',
  },
  {
    name: 'Polonnaruwa Ancient City',
    description: 'A UNESCO World Heritage Site — the medieval capital of Sri Lanka with remarkably preserved ruins of palaces, temples, and the famous Gal Vihara rock sculptures.',
    image: '/assets/generated/srilanka-kandy.dim_800x500.png',
    location: 'Polonnaruwa, North Central Province',
  },
];

const hotels = [
  {
    name: 'Colombo City Hostel & Budget Hotels',
    category: 'Budget',
    price: '₹1,500 – ₹3,500/night',
    description: 'Clean, well-located budget guesthouses and hostels in Colombo and Kandy. Many offer free breakfast and helpful staff for planning day trips.',
    rating: 3.9,
  },
  {
    name: 'Cinnamon Red Colombo',
    category: 'Mid-Range',
    price: '₹5,000 – ₹9,000/night',
    description: 'A modern, design-forward hotel in central Colombo with a rooftop pool, multiple dining options, and excellent connectivity to the city\'s attractions.',
    rating: 4.3,
  },
  {
    name: '98 Acres Resort, Ella',
    category: 'Superior',
    price: '₹10,000 – ₹18,000/night',
    description: 'A stunning hillside resort in Ella with panoramic views of the tea plantations, infinity pool, and beautifully designed rooms blending into the landscape.',
    rating: 4.6,
  },
  {
    name: 'Amangalla, Galle Fort',
    category: 'Deluxe',
    price: '₹30,000 – ₹55,000/night',
    description: 'A legendary colonial-era hotel within the Galle Fort walls, offering timeless elegance, a beautiful pool, and impeccable service in a historic setting.',
    rating: 4.8,
  },
  {
    name: 'Amanwella, Tangalle',
    category: '5-Star Luxury',
    price: '₹60,000 – ₹1,50,000/night',
    description: 'An ultra-luxury Aman resort on a secluded beach with stunning ocean views, private plunge pools, and the signature Aman service experience.',
    rating: 5.0,
  },
];

const foods = [
  { name: 'Rice & Curry', description: 'The cornerstone of Sri Lankan cuisine — steamed rice served with multiple curries including dhal, coconut sambol, and various vegetable and meat preparations.' },
  { name: 'Kottu Roti', description: 'Sri Lanka\'s beloved street food — chopped flatbread stir-fried with vegetables, egg, and meat on a hot griddle. The rhythmic chopping sound is iconic.' },
  { name: 'Hoppers (Appa)', description: 'Bowl-shaped crispy pancakes made from fermented rice flour and coconut milk. Egg hoppers with a fried egg in the center are a popular breakfast.' },
  { name: 'String Hoppers', description: 'Steamed rice noodle nests served with coconut milk curry and sambol. A traditional Sri Lankan breakfast found throughout the island.' },
  { name: 'Pol Sambol', description: 'A fiery coconut relish made with freshly grated coconut, red chili, lime, and Maldive fish. An essential accompaniment to almost every Sri Lankan meal.' },
  { name: 'Ceylon Tea', description: 'Sri Lanka produces some of the world\'s finest tea. Visit a tea estate in Nuwara Eliya or Ella for a factory tour and freshly brewed cup of authentic Ceylon tea.' },
  { name: 'Watalappan', description: 'A rich, steamed coconut custard pudding flavored with jaggery, cardamom, and nutmeg. A traditional Malay-influenced Sri Lankan dessert.' },
];

const transport = [
  { mode: 'Scenic Train Journeys', description: 'Sri Lanka\'s train network offers some of the world\'s most scenic rides. The Kandy to Ella route through tea plantations is legendary. Book in advance for observation car seats.' },
  { mode: 'Intercity Buses', description: 'An extensive and affordable bus network connecting all major cities and towns. Air-conditioned express buses are available for longer routes.' },
  { mode: 'Tuk-Tuks (Three-Wheelers)', description: 'The most popular way to get around locally. Negotiate the fare before boarding or insist on the meter. Tuk-tuks are available everywhere and add to the local experience.' },
  { mode: 'Taxis & PickMe/Uber', description: 'PickMe is Sri Lanka\'s leading ride-hailing app, similar to Uber. Available in Colombo and major cities. More reliable and transparent pricing than negotiating with tuk-tuks.' },
  { mode: 'Hired Cars with Driver', description: 'The most comfortable way to explore Sri Lanka. A hired car with an experienced driver-guide costs around ₹3,000–₹5,000 per day and allows flexible itinerary planning.' },
  { mode: 'Coastal Ferries', description: 'Ferry services connect Colombo to Jaffna and operate along the coast. A scenic alternative to road travel for certain routes.' },
];

export default function SriLanka() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/assets/generated/sri-lanka-hero.dim_1200x600.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">Pearl of the Indian Ocean</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">Sri Lanka</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">Ancient ruins, lush tea plantations, golden beaches, and warm hospitality</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link to="/international" className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to International Tours
        </Link>
      </div>

      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
          <TreePine className="w-7 h-7 text-gold" /> Top Attractions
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
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">West Coast: December – March ☀️</h3>
            <p className="text-muted-foreground leading-relaxed">The best time for the west and south coasts (Colombo, Galle, Mirissa). Dry, sunny weather perfect for beaches, whale watching, and cultural sites. Peak tourist season with higher prices.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-teal">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">East Coast: May – September 🌊</h3>
            <p className="text-muted-foreground leading-relaxed">The dry season for the east coast (Trincomalee, Arugam Bay). While the southwest monsoon brings rain to the west, the east coast enjoys sunshine and calm seas — perfect for surfing and diving.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-muted-foreground">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Southwest Monsoon: May – September 🌧️</h3>
            <p className="text-muted-foreground leading-relaxed">Heavy rains on the west and south coasts. However, the hill country (Kandy, Ella, Nuwara Eliya) remains lush and beautiful. Lower hotel rates and fewer tourists make it good value.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-blue-400">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Northeast Monsoon: October – January 🌦️</h3>
            <p className="text-muted-foreground leading-relaxed">Rain affects the north and east coasts. The west coast and hill country are generally dry. The Kandy Esala Perahera festival in July/August is one of Asia's most spectacular cultural events.</p>
          </div>
        </div>
      </section>

      <DestinationContactCTA destination="Sri Lanka" />
    </div>
  );
}
