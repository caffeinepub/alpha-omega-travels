import { Link } from '@tanstack/react-router';
import { ArrowLeft, MapPin, Star, Clock, Cloud, Utensils, Car } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  { name: 'Grand Palace & Wat Phra Kaew', description: 'Bangkok\'s most iconic landmark — the dazzling Grand Palace complex housing the sacred Emerald Buddha temple, a masterpiece of Thai architecture.', emoji: '👑' },
  { name: 'Wat Pho (Temple of the Reclining Buddha)', description: 'Home to the magnificent 46-metre gold-plated Reclining Buddha and the birthplace of traditional Thai massage — a must-visit temple.', emoji: '🙏' },
  { name: 'Chatuchak Weekend Market', description: 'One of the world\'s largest markets with 15,000+ stalls selling everything from street food and antiques to clothing and handicrafts.', emoji: '🛍️' },
  { name: 'Chao Phraya River & Floating Markets', description: 'Cruise the "River of Kings" past temples and palaces, or visit the famous Damnoen Saduak Floating Market for a unique Thai experience.', emoji: '⛵' },
  { name: 'Khao San Road', description: 'Bangkok\'s legendary backpacker street — a vibrant hub of street food, bars, budget guesthouses, and the city\'s most eclectic nightlife.', emoji: '🌃' },
  { name: 'Wat Arun (Temple of Dawn)', description: 'The stunning riverside temple decorated with colorful porcelain tiles, best viewed at sunset when it glows golden across the Chao Phraya.', emoji: '🌅' },
  { name: 'Lumphini Park & Sky Bar', description: 'Bangkok\'s green lung for morning tai chi and jogging, plus the iconic Sky Bar at Lebua State Tower for cocktails with a 360° city panorama.', emoji: '🌿' },
  { name: 'Asiatique The Riverfront', description: 'A riverside night market in a converted warehouse complex with 1,500 shops, 40 restaurants, a Ferris wheel, and nightly Muay Thai shows.', emoji: '🎡' },
  { name: 'Jim Thompson House', description: 'A beautiful complex of traditional Thai houses showcasing the collection of American silk entrepreneur Jim Thompson. Fascinating history and architecture.', emoji: '🏛️' },
  { name: 'Chinatown (Yaowarat)', description: 'Bangkok\'s vibrant Chinatown with gold shops, seafood restaurants, and street food stalls. Comes alive at night with neon signs and incredible food.', emoji: '🏮' },
  { name: 'Erawan Shrine', description: 'A sacred Hindu shrine at the Ratchaprasong intersection, always surrounded by worshippers, offerings, and traditional Thai dance performances.', emoji: '✨' },
];

const hotels = [
  { category: 'Budget / Economy', stars: 1, name: 'NapPark Hostel @ Khao San', location: 'Khao San Road, Bangkok', tariff: '₹800 – ₹2,500 / night (~$10–$30)', highlights: 'Popular hostel; great location; social atmosphere; clean dorms and private rooms.', color: 'border-gray-300' },
  { category: '2-Star', stars: 2, name: 'Buddy Lodge Hotel', location: 'Khao San Road, Bangkok', tariff: '₹3,000 – ₹5,500 / night (~$37–$67)', highlights: 'Boutique hotel; rooftop pool; central location; good value.', color: 'border-blue-300' },
  { category: '3-Star', stars: 3, name: 'Ibis Bangkok Riverside', location: 'Charoen Nakhon, Bangkok', tariff: '₹6,000 – ₹10,000 / night (~$73–$122)', highlights: 'River views, pool, modern rooms, free shuttle boat to BTS.', color: 'border-teal' },
  { category: '4-Star', stars: 4, name: 'Chatrium Hotel Riverside', location: 'Charoen Krung, Bangkok', tariff: '₹12,000 – ₹20,000 / night (~$146–$244)', highlights: 'Stunning river views, large pool, multiple restaurants, spa.', color: 'border-gold' },
  { category: '5-Star Luxury', stars: 5, name: 'Mandarin Oriental Bangkok', location: 'Charoen Krung, Bangkok', tariff: '₹35,000 – ₹90,000 / night (~$427–$1,098)', highlights: 'Legendary hotel since 1876; Authors\' Lounge; riverside setting; impeccable service.', color: 'border-yellow-400' },
];

const foodSpots = [
  { name: 'Jay Fai', type: 'Michelin-starred Street Food', specialty: 'Crab omelette, drunken noodles — legendary Bangkok street cook' },
  { name: 'Pad Thai Thip Samai', type: 'Street Food Institution', specialty: 'Bangkok\'s most famous Pad Thai since 1966' },
  { name: 'Or Tor Kor Market', type: 'Premium Food Market', specialty: 'Fresh tropical fruits, Thai curries, premium local produce' },
  { name: 'Gaggan Anand', type: 'Fine Dining', specialty: 'Progressive Indian cuisine — Asia\'s best restaurant multiple times' },
  { name: 'Chinatown (Yaowarat) Street Food', type: 'Street Food District', specialty: 'Roast duck, dim sum, seafood, mango sticky rice' },
  { name: 'Somtum Der', type: 'Isaan Restaurant', specialty: 'Authentic northeastern Thai food — papaya salad, grilled chicken' },
  { name: 'Nang Loeng Market', type: 'Historic Food Market', specialty: 'Traditional Thai sweets, old-school Bangkok cuisine' },
];

const cabServices = [
  { name: 'Grab Thailand', type: 'App-based Ride-hailing', note: 'Most popular app; GrabCar, GrabBike, GrabTaxi all available' },
  { name: 'BTS Skytrain', type: 'Elevated Rail', note: 'Covers central Bangkok; Sukhumvit and Silom lines; use Rabbit card' },
  { name: 'MRT Bangkok', type: 'Metro Rail', note: 'Underground metro connecting key areas; Blue and Purple lines' },
  { name: 'Metered Taxis', type: 'Traditional Taxi', note: 'Abundant and affordable; always insist on meter; colorful cars' },
  { name: 'Tuk-Tuk', type: 'Auto Rickshaw', note: 'Iconic three-wheeled vehicle; negotiate price before boarding; fun experience' },
  { name: 'Chao Phraya Express Boat', type: 'River Ferry', note: 'Scenic and affordable way to travel along the river; stops at major temples' },
  { name: 'Airport Rail Link', type: 'Express Train', note: 'Connects Suvarnabhumi Airport to Phaya Thai station in 30 minutes' },
  { name: 'Khlong (Canal) Boats', type: 'Canal Boat', note: 'Express boats on Saen Saep Canal; useful for east-west travel across Bangkok' },
];

export default function Bangkok() {
  return (
    <div className="bg-background">
      <section
        className="relative h-[60vh] min-h-[400px] flex items-end"
        style={{ backgroundImage: `url(/assets/generated/bangkok-attractions.dim_1200x600.png)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <Link to="/international" className="inline-flex items-center gap-2 text-white/80 hover:text-gold transition-colors font-body text-sm mb-4">
            <ArrowLeft size={16} /> Back to International Tours
          </Link>
          <div className="flex items-center gap-3 mb-2"><MapPin size={20} className="text-gold" /><span className="font-body text-gold text-sm font-semibold tracking-widest uppercase">Southeast Asia · Thailand</span></div>
          <h1 className="font-heading font-black text-5xl md:text-6xl text-white drop-shadow-lg">Bangkok</h1>
          <p className="font-body text-white/85 text-lg mt-3 max-w-2xl">City of Angels — the Grand Palace, Wat Pho, floating markets, rooftop bars, and an electrifying street food scene that never sleeps.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        <section>
          <div className="flex items-center gap-3 mb-6"><Clock size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Best Time to Visit</h2></div>
          <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
            <p className="font-body text-muted-foreground leading-relaxed text-base">
              <strong className="text-foreground">November to February (Cool Season)</strong> is the best time — pleasant temperatures, low humidity, and clear skies perfect for sightseeing.
              <strong className="text-foreground"> Songkran (April 13–15)</strong> is the Thai New Year water festival — the world's biggest water fight and an unforgettable experience.
              <strong className="text-foreground"> Loy Krathong (November)</strong> is a magical festival of lights on the river.
              Avoid <strong className="text-foreground">June to October</strong> (rainy season) if you prefer dry weather, though prices are lower.
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6"><Cloud size={24} className="text-gold" /><h2 className="font-heading font-bold text-3xl text-foreground">Weather & Climate</h2></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { season: 'Nov – Feb', label: 'Cool Season (Best)', temp: '22–32°C', desc: 'Ideal weather; low humidity; perfect for all outdoor activities.' },
              { season: 'Mar – May', label: 'Hot Season', temp: '30–40°C', desc: 'Very hot and dry; Songkran in April; indoor attractions recommended.' },
              { season: 'Jun – Aug', label: 'Rainy Season', temp: '28–35°C', desc: 'Afternoon showers; lush greenery; fewer tourists; lower prices.' },
              { season: 'Sep – Oct', label: 'Peak Rainy Season', temp: '27–33°C', desc: 'Heaviest rainfall; possible flooding; lowest prices of the year.' },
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
      <DestinationContactCTA destination="Bangkok" />
    </div>
  );
}
