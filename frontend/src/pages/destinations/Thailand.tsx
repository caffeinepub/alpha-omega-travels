import { Link } from '@tanstack/react-router';
import { ArrowLeft, MapPin, Star, Clock, Cloud, Utensils, Car } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  { name: 'Phi Phi Islands', description: 'Stunning limestone cliffs, crystal-clear turquoise waters, and vibrant coral reefs — one of Southeast Asia\'s most beautiful island groups.', emoji: '🏝️' },
  { name: 'Chiang Mai Old City & Temples', description: 'Thailand\'s cultural capital with 300+ ancient temples, night bazaars, elephant sanctuaries, and the famous Yi Peng Lantern Festival.', emoji: '🏯' },
  { name: 'Ayutthaya Historical Park', description: 'UNESCO World Heritage site — the ancient capital of Thailand with magnificent ruins of temples, palaces, and Buddha statues.', emoji: '🗿' },
  { name: 'Railay Beach, Krabi', description: 'Accessible only by boat, this stunning beach is surrounded by towering limestone cliffs, perfect for rock climbing, kayaking, and relaxation.', emoji: '🧗' },
  { name: 'Elephant Nature Park, Chiang Mai', description: 'An ethical elephant sanctuary where you can feed, bathe, and walk with rescued elephants in their natural habitat — a life-changing experience.', emoji: '🐘' },
  { name: 'Phuket Old Town & Patong Beach', description: 'Colorful Sino-Portuguese architecture in the old town and the vibrant Patong Beach with its famous nightlife, water sports, and Bangla Road.', emoji: '🌊' },
  { name: 'Doi Inthanon National Park', description: 'Thailand\'s highest peak with stunning waterfalls, hill tribe villages, twin royal pagodas, and cool misty forests — a nature lover\'s paradise.', emoji: '🌲' },
  { name: 'Koh Samui', description: 'Thailand\'s second-largest island with beautiful beaches, the famous Big Buddha temple, Ang Thong Marine Park, and vibrant nightlife at Chaweng Beach.', emoji: '🌴' },
  { name: 'Sukhothai Historical Park', description: 'The birthplace of Thai civilization — a UNESCO World Heritage site with beautifully preserved ruins of the first Thai kingdom\'s capital.', emoji: '🏛️' },
  { name: 'Erawan National Park', description: 'Famous for its seven-tiered emerald-green waterfall in Kanchanaburi province. Each tier has a natural pool perfect for swimming.', emoji: '💧' },
  { name: 'Floating Markets (Damnoen Saduak)', description: 'Iconic floating markets near Bangkok where vendors in wooden boats sell tropical fruits, Thai snacks, and souvenirs along narrow canals.', emoji: '⛵' },
];

const hotels = [
  { category: 'Budget / Economy', stars: 1, name: 'Lub d Bangkok Silom', location: 'Silom, Bangkok', tariff: '₹1,000 – ₹3,000 / night (~$12–$37)', highlights: 'Award-winning hostel; social spaces; great location; clean and modern.', color: 'border-gray-300' },
  { category: '2-Star', stars: 2, name: 'Baan Dinso Resort, Chiang Mai', location: 'Old City, Chiang Mai', tariff: '₹3,500 – ₹6,000 / night (~$43–$73)', highlights: 'Charming guesthouse; traditional Thai style; central location.', color: 'border-blue-300' },
  { category: '3-Star', stars: 3, name: 'Novotel Phuket Surin Beach', location: 'Surin Beach, Phuket', tariff: '₹7,000 – ₹12,000 / night (~$85–$146)', highlights: 'Beachfront location, pool, multiple restaurants, water sports.', color: 'border-teal' },
  { category: '4-Star', stars: 4, name: 'Anantara Chiang Mai Resort', location: 'Chiang Mai', tariff: '₹15,000 – ₹25,000 / night (~$183–$305)', highlights: 'Riverside setting, colonial architecture, spa, cooking classes.', color: 'border-gold' },
  { category: '5-Star Luxury', stars: 5, name: 'Amanpuri Resort', location: 'Pansea Beach, Phuket', tariff: '₹60,000 – ₹2,00,000 / night (~$732–$2,440)', highlights: 'Ultra-luxury private pavilions; private beach; world-class spa; iconic Aman resort.', color: 'border-yellow-400' },
];

const foodSpots = [
  { name: 'Khao Soi Khun Yai', type: 'Street Food (Chiang Mai)', specialty: 'Khao Soi — Northern Thai coconut curry noodle soup' },
  { name: 'Pad Thai Fawng', type: 'Street Food (Bangkok)', specialty: 'Authentic Pad Thai cooked in a traditional wok' },
  { name: 'Nahm Restaurant', type: 'Fine Dining (Bangkok)', specialty: 'Award-winning traditional Thai cuisine' },
  { name: 'Phuket Town Night Market', type: 'Night Market', specialty: 'Moo Ping (grilled pork), Roti, Satay, Mango Sticky Rice' },
  { name: 'Chiang Mai Night Bazaar Food', type: 'Night Market', specialty: 'Sai Oua (Northern sausage), Larb, Sticky Rice' },
  { name: 'Krua Apsorn', type: 'Traditional Restaurant (Bangkok)', specialty: 'Royal Thai cuisine; crab omelette; stir-fried dishes' },
  { name: 'Floating Market Food Stalls', type: 'Floating Market', specialty: 'Fresh coconut ice cream, boat noodles, grilled corn' },
];

const cabServices = [
  { name: 'Grab Thailand', type: 'App-based Ride-hailing', note: 'Available in Bangkok, Chiang Mai, Phuket; most reliable option' },
  { name: 'BTS Skytrain & MRT', type: 'Rail (Bangkok)', note: 'Best for Bangkok city travel; use Rabbit/MRT card' },
  { name: 'Songthaew (Red Truck)', type: 'Shared Taxi', note: 'Shared pickup trucks in Chiang Mai; affordable and fun' },
  { name: 'Tuk-Tuk', type: 'Auto Rickshaw', note: 'Iconic Thai transport; negotiate fare; great for short distances' },
  { name: 'Long-tail Boat', type: 'Water Transport', note: 'Essential for island hopping and canal tours in Bangkok' },
  { name: 'Minivan Services', type: 'Intercity Transport', note: 'Affordable minivans connecting cities like Bangkok-Chiang Mai-Phuket' },
  { name: 'Island Ferries', type: 'Ferry', note: 'Regular ferries to Koh Samui, Koh Phangan, Koh Tao, and Phi Phi Islands' },
];

export default function Thailand() {
  return (
    <div className="bg-background">
      <section
        className="relative h-[60vh] min-h-[400px] flex items-end"
        style={{ backgroundImage: `url(/assets/generated/thailand-attractions.dim_1200x600.png)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <Link to="/international" className="inline-flex items-center gap-2 text-white/80 hover:text-gold transition-colors font-body text-sm mb-4">
            <ArrowLeft size={16} /> Back to International Tours
          </Link>
          <div className="flex items-center gap-3 mb-2"><MapPin size={20} className="text-gold" /><span className="font-body text-gold text-sm font-semibold tracking-widest uppercase">Southeast Asia</span></div>
          <h1 className="font-heading font-black text-5xl md:text-6xl text-white drop-shadow-lg">Thailand</h1>
          <p className="font-body text-white/85 text-lg mt-3 max-w-2xl">The Land of Smiles — ornate temples, vibrant street food, tropical islands, elephant sanctuaries, and the bustling energy of Bangkok.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        <section>
          <div className="flex items-center gap-3 mb-6"><Clock size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Best Time to Visit</h2></div>
          <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
            <p className="font-body text-muted-foreground leading-relaxed text-base">
              <strong className="text-foreground">November to February (Cool Season)</strong> is the best time — pleasant temperatures, low humidity, and clear skies.
              <strong className="text-foreground"> Songkran (April 13–15)</strong> is the Thai New Year water festival — the world's biggest water fight and an unforgettable cultural experience.
              <strong className="text-foreground"> Loy Krathong (November)</strong> is a magical festival of lights celebrated on rivers and lakes across Thailand.
              Avoid <strong className="text-foreground">June to October</strong> (rainy season) for beach holidays, though northern Thailand is still pleasant.
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6"><Cloud size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Weather & Climate</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { season: 'Nov – Feb', label: 'Cool Season (Best)', temp: '18–32°C', desc: 'Ideal weather; low humidity; perfect for all outdoor activities and beaches.' },
              { season: 'Mar – May', label: 'Hot Season', temp: '28–40°C', desc: 'Very hot; Songkran in April; good for indoor attractions and waterfalls.' },
              { season: 'Jun – Aug', label: 'Rainy Season', temp: '26–35°C', desc: 'Afternoon showers; lush greenery; fewer tourists; lower prices.' },
              { season: 'Sep – Oct', label: 'Peak Rainy Season', temp: '25–33°C', desc: 'Heaviest rainfall; some islands inaccessible; lowest prices of the year.' },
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
          <div className="flex items-center gap-3 mb-6"><Utensils size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Local Food, Restaurants & Street Food</h2></div>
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
      <DestinationContactCTA destination="Thailand" />
    </div>
  );
}
