import { Link } from '@tanstack/react-router';
import { ArrowLeft, MapPin, Star, Clock, Cloud, Utensils, Car } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  { name: 'Tanah Lot Temple', description: 'Bali\'s most iconic sea temple perched on a rocky outcrop in the ocean — spectacular at sunset when the sky turns golden and orange.', emoji: '⛩️' },
  { name: 'Ubud Monkey Forest', description: 'A sacred sanctuary home to over 700 Balinese long-tailed macaques, set within ancient temple ruins and lush tropical forest.', emoji: '🐒' },
  { name: 'Tegallalang Rice Terraces', description: 'Breathtaking UNESCO-listed emerald-green rice terraces carved into the hillside near Ubud — a quintessential Bali landscape.', emoji: '🌾' },
  { name: 'Seminyak & Kuta Beach', description: 'Bali\'s most famous beaches — Kuta for surfing and sunsets, Seminyak for upscale beach clubs, fine dining, and boutique shopping.', emoji: '🏄' },
  { name: 'Mount Batur Sunrise Trek', description: 'An active volcano offering a pre-dawn trek to the summit for a breathtaking sunrise view over the caldera lake and surrounding mountains.', emoji: '🌋' },
  { name: 'Uluwatu Temple & Kecak Dance', description: 'A dramatic clifftop temple 70 metres above the Indian Ocean, famous for the mesmerizing Kecak fire dance performed at sunset.', emoji: '🔥' },
  { name: 'Nusa Penida Island', description: 'A stunning island off Bali\'s southeast coast with dramatic cliffs, crystal-clear waters, Kelingking Beach, and the famous Angel\'s Billabong.', emoji: '🏝️' },
  { name: 'Tirta Empul Temple', description: 'A sacred Hindu water temple where Balinese Hindus perform purification rituals in holy spring water. Visitors can participate in the melukat ceremony.', emoji: '💧' },
  { name: 'Besakih Temple (Mother Temple)', description: 'Bali\'s largest and holiest temple complex on the slopes of Mount Agung. Known as the "Mother Temple," it comprises 23 separate temples.', emoji: '🏯' },
  { name: 'Ubud Art Market & Palace', description: 'The heart of Bali\'s arts scene — browse handmade crafts, batik, woodcarvings, and silver jewellery at the market, then visit the royal Ubud Palace.', emoji: '🎨' },
  { name: 'Jimbaran Bay Seafood', description: 'A beautiful crescent bay famous for its seafood restaurants on the beach. Dine on fresh grilled fish and prawns with your feet in the sand at sunset.', emoji: '🦞' },
  { name: 'Waterbom Bali', description: 'Asia\'s top-rated water park in Kuta with thrilling slides, a lazy river, and lush tropical gardens. Perfect for families and thrill-seekers.', emoji: '🌊' },
];

const hotels = [
  { category: 'Budget / Economy', stars: 1, name: 'Puri Garden Hotel & Hostel', location: 'Ubud, Bali', tariff: '₹1,200 – ₹3,000 / night (~$15–$37)', highlights: 'Lush garden setting; pool; friendly staff; great value in Ubud.', color: 'border-gray-300' },
  { category: '2-Star', stars: 2, name: 'Kuta Paradiso Hotel', location: 'Kuta, Bali', tariff: '₹3,500 – ₹6,000 / night (~$43–$73)', highlights: 'Pool, restaurant, close to Kuta Beach and shopping; good value.', color: 'border-blue-300' },
  { category: '3-Star', stars: 3, name: 'Alaya Resort Ubud', location: 'Ubud, Bali', tariff: '₹8,000 – ₹14,000 / night (~$98–$171)', highlights: 'Infinity pool, jungle views, spa, yoga classes, Balinese architecture.', color: 'border-teal' },
  { category: '4-Star', stars: 4, name: 'Katamama Hotel', location: 'Seminyak, Bali', tariff: '₹18,000 – ₹30,000 / night (~$220–$366)', highlights: 'Boutique luxury; handcrafted Balinese art; rooftop pool; Potato Head Beach Club access.', color: 'border-gold' },
  { category: '5-Star Luxury', stars: 5, name: 'Four Seasons Resort Bali at Sayan', location: 'Ubud, Bali', tariff: '₹55,000 – ₹1,80,000 / night (~$671–$2,195)', highlights: 'Iconic jungle resort; private villas with plunge pools; world-class spa; rice terrace views.', color: 'border-yellow-400' },
];

const foodSpots = [
  { name: 'Locavore', type: 'Fine Dining (Ubud)', specialty: 'Farm-to-table Indonesian cuisine; Asia\'s 50 Best Restaurants' },
  { name: 'Warung Babi Guling Ibu Oka', type: 'Traditional Warung (Ubud)', specialty: 'Babi Guling (suckling pig) — Bali\'s most famous dish' },
  { name: 'Sardine Restaurant', type: 'Seafood Restaurant (Seminyak)', specialty: 'Fresh seafood in a stunning rice paddy setting' },
  { name: 'Kopi Bali House', type: 'Café', specialty: 'Kopi Luwak (civet coffee), Balinese coffee, local snacks' },
  { name: 'Gianyar Night Market', type: 'Night Market', specialty: 'Babi Guling, Sate Lilit, Lawar, Jaja (Balinese sweets)' },
  { name: 'Naughty Nuri\'s Warung', type: 'BBQ Warung (Ubud)', specialty: 'Legendary pork ribs and martinis — a Bali institution' },
  { name: 'Merah Putih', type: 'Modern Indonesian (Seminyak)', specialty: 'Elevated Indonesian cuisine in a stunning bamboo pavilion' },
];

const cabServices = [
  { name: 'Private Driver / Charter Car', type: 'Chartered Car', note: 'Most popular option in Bali; hire a driver for the day (IDR 400,000–600,000); flexible and convenient for temple hopping' },
  { name: 'GoJek', type: 'App-based Ride-hailing', note: 'Indonesia\'s leading super-app; GoRide (motorbike) and GoCar available; very affordable' },
  { name: 'Grab Bali', type: 'App-based Ride-hailing', note: 'Available in Bali; GrabCar and GrabBike; cashless and convenient' },
  { name: 'Kura-Kura Bus', type: 'Tourist Shuttle Bus', note: 'Hop-on hop-off tourist bus connecting Kuta, Seminyak, Ubud, and Sanur; affordable day pass' },
  { name: 'Scooter / Motorbike Rental', type: 'Self-Drive', note: 'Most popular way to explore Bali; IDR 60,000–100,000/day; international driving permit required' },
  { name: 'Fast Boat to Nusa Islands', type: 'Speedboat', note: 'Fast boats from Sanur to Nusa Penida, Nusa Lembongan, and Nusa Ceningan; 30–45 minutes' },
];

export default function Bali() {
  return (
    <div className="bg-background">
      <section
        className="relative h-[60vh] min-h-[400px] flex items-end"
        style={{ backgroundImage: `url(/assets/generated/bali-attractions.dim_1200x600.png)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <Link to="/international" className="inline-flex items-center gap-2 text-white/80 hover:text-gold transition-colors font-body text-sm mb-4">
            <ArrowLeft size={16} /> Back to International Tours
          </Link>
          <div className="flex items-center gap-3 mb-2"><MapPin size={20} className="text-gold" /><span className="font-body text-gold text-sm font-semibold tracking-widest uppercase">Southeast Asia · Indonesia</span></div>
          <h1 className="font-heading font-black text-5xl md:text-6xl text-white drop-shadow-lg">Bali</h1>
          <p className="font-body text-white/85 text-lg mt-3 max-w-2xl">The Island of the Gods — terraced rice paddies, sacred temples, world-class surf, and a spiritual atmosphere unlike anywhere else.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        <section>
          <div className="flex items-center gap-3 mb-6"><Clock size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Best Time to Visit</h2></div>
          <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
            <p className="font-body text-muted-foreground leading-relaxed text-base">
              <strong className="text-foreground">April to October (Dry Season)</strong> is the best time — sunny skies, low humidity, and perfect beach and trekking conditions. 
              <strong className="text-foreground"> July and August</strong> are peak season with the most visitors and highest prices. 
              <strong className="text-foreground">November to March (Wet Season)</strong> brings heavy afternoon rains but lush green landscapes and fewer tourists. 
              The <strong className="text-foreground">Nyepi (Day of Silence)</strong> in March is a unique cultural experience — the entire island shuts down for 24 hours.
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6"><Cloud size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Weather & Climate</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { season: 'Apr – Jun', label: 'Dry Season Start', temp: '26–32°C', desc: 'Ideal weather; clear skies; perfect for beaches and trekking.' },
              { season: 'Jul – Aug', label: 'Peak Season', temp: '25–30°C', desc: 'Busiest time; best weather; book accommodation well in advance.' },
              { season: 'Sep – Oct', label: 'Dry Season End', temp: '26–32°C', desc: 'Still great weather; fewer crowds than July–August; good value.' },
              { season: 'Nov – Mar', label: 'Wet Season', temp: '27–33°C', desc: 'Afternoon showers; lush greenery; lower prices; fewer tourists.' },
            ].map((w) => (
              <div key={w.season} className="bg-card border border-border rounded-xl p-5 shadow-card">
                <div className="font-body text-xs font-semibold text-gold tracking-widest uppercase mb-1">{w.season}</div>
                <div className="font-heading font-semibold text-foreground text-lg mb-1">{w.label}</div>
                <div className="font-body text-2xl font-bold text-teal mb-2">{w.temp}</div>
                <p className="font-body text-sm text-muted-foreground">{w.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6"><Star size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Top Attractions</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {attractions.map((a, i) => (
              <div key={a.name} className="bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-gold transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center text-2xl flex-shrink-0 shadow">{a.emoji}</div>
                  <div>
                    <div className="font-body text-xs text-gold font-semibold tracking-widest uppercase mb-1">#{i + 1}</div>
                    <h3 className="font-heading font-semibold text-xl text-foreground mb-2">{a.name}</h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{a.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6"><Star size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Hotels by Category</h2></div>
          <p className="font-body text-muted-foreground mb-6 text-sm">*Tariffs are approximate/indicative and subject to change based on season and availability.</p>
          <div className="space-y-4">
            {hotels.map((h) => (
              <div key={h.name} className={`bg-card border-l-4 ${h.color} border border-border rounded-2xl p-6 shadow-card`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1"><span className="font-body text-xs font-semibold text-gold tracking-widest uppercase">{h.category}</span><span className="text-gold">{'★'.repeat(h.stars)}</span></div>
                    <h3 className="font-heading font-semibold text-xl text-foreground">{h.name}</h3>
                    <p className="font-body text-sm text-muted-foreground mt-1"><MapPin size={12} className="inline mr-1" />{h.location}</p>
                    <p className="font-body text-sm text-muted-foreground mt-2">{h.highlights}</p>
                  </div>
                  <div className="bg-background border border-border rounded-xl px-4 py-3 text-center min-w-[180px]">
                    <div className="font-body text-xs text-muted-foreground mb-1">Approx. Tariff</div>
                    <div className="font-heading font-bold text-teal text-sm">{h.tariff}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6"><Utensils size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Local Food, Restaurants & Warungs</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {foodSpots.map((f) => (
              <div key={f.name} className="bg-card border border-border rounded-xl p-5 shadow-card">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-1">{f.name}</h3>
                <div className="font-body text-xs text-teal font-semibold uppercase tracking-wide mb-2">{f.type}</div>
                <p className="font-body text-sm text-muted-foreground">{f.specialty}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6"><Car size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Transport Services</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cabServices.map((c) => (
              <div key={c.name} className="bg-card border border-border rounded-xl p-5 shadow-card flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg teal-gradient flex items-center justify-center flex-shrink-0"><Car size={18} className="text-white" /></div>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground">{c.name}</h3>
                  <div className="font-body text-xs text-gold font-semibold uppercase tracking-wide mb-1">{c.type}</div>
                  <p className="font-body text-sm text-muted-foreground">{c.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <DestinationContactCTA destination="Bali" />
    </div>
  );
}
