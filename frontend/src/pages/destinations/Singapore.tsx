import { Link } from '@tanstack/react-router';
import { MapPin, Star, Utensils, Train, Hotel, Calendar, ArrowLeft } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  {
    name: 'Marina Bay Sands',
    description: "An iconic integrated resort featuring a rooftop infinity pool, luxury hotel, casino, and the ArtScience Museum. The SkyPark offers panoramic views of the city skyline. Entry: approx. ₹1,500 per person (SkyPark Observation Deck).",
    image: '/assets/generated/sg-attraction-marina-bay-sands.dim_800x500.jpg',
    location: 'Marina Bay',
  },
  {
    name: 'Gardens by the Bay',
    description: "A futuristic nature park featuring the iconic Supertree Grove, Cloud Forest, and Flower Dome. The nightly light and sound show is a must-see spectacle. Entry: approx. ₹1,800 per person (Cloud Forest + Flower Dome combo).",
    image: '/assets/generated/sg-attraction-gardens-by-the-bay.dim_800x500.jpg',
    location: 'Marina Bay',
  },
  {
    name: 'Sentosa Island',
    description: "Singapore's premier resort island with Universal Studios, S.E.A. Aquarium, Adventure Cove Waterpark, and beautiful beaches. Entry: approx. ₹5,500 per person (Universal Studios); island access Free.",
    image: '/assets/generated/sg-attraction-sentosa-island.dim_800x500.jpg',
    location: 'Sentosa',
  },
  {
    name: 'Universal Studios Singapore',
    description: "Southeast Asia's only Universal Studios theme park with 28 rides and attractions across 7 themed zones. A thrilling day out for families and adventure seekers. Entry: approx. ₹5,500 per person.",
    image: '/assets/generated/sg-attraction-universal-studios.dim_800x500.jpg',
    location: 'Sentosa',
  },
  {
    name: 'Singapore Zoo',
    description: "One of the world's best zoos with open-concept enclosures allowing animals to roam freely. Home to over 2,800 animals across 300 species. Entry: approx. ₹2,800 per person.",
    image: '/assets/generated/sg-attraction-singapore-zoo.dim_800x500.jpg',
    location: 'Mandai',
  },
  {
    name: 'Chinatown',
    description: 'A vibrant heritage district with colorful shophouses, Buddhist temples, hawker centers, and traditional shops selling souvenirs and local crafts. Entry: Free.',
    image: '/assets/generated/sg-attraction-chinatown.dim_800x500.jpg',
    location: 'Central Singapore',
  },
  {
    name: 'Little India',
    description: 'A sensory feast of colorful temples, fragrant flower garlands, spice shops, and authentic Indian restaurants. The Sri Veeramakaliamman Temple is a highlight. Entry: Free.',
    image: '/assets/generated/sg-attraction-little-india.dim_800x500.jpg',
    location: 'Central Singapore',
  },
  {
    name: 'Merlion Park',
    description: "Home to Singapore's iconic Merlion statue — half lion, half fish — symbolizing the city's origins. Offers stunning views of Marina Bay and the skyline. Entry: Free.",
    image: '/assets/generated/sg-attraction-merlion.dim_800x500.jpg',
    location: 'Marina Bay',
  },
  {
    name: 'Orchard Road',
    description: "Singapore's premier shopping boulevard stretching 2.2 km, lined with world-class malls, luxury boutiques, and international dining options. A shopaholic's paradise. Entry: Free.",
    image: '/assets/generated/sg-attraction-orchard-road.dim_800x500.jpg',
    location: 'Orchard',
  },
  {
    name: 'Singapore Botanic Gardens',
    description: "A UNESCO World Heritage Site and one of the finest tropical gardens in the world. Home to the National Orchid Garden with over 1,000 orchid species. Entry: Free (Orchid Garden approx. ₹500 per person).",
    image: '/assets/generated/sg-attraction-botanical-gardens.dim_800x500.jpg',
    location: 'Tanglin',
  },
  {
    name: 'Clarke Quay',
    description: "A vibrant riverside quay with restored warehouses converted into restaurants, bars, and nightclubs. The perfect spot for evening dining and entertainment along the Singapore River. Entry: Free.",
    image: '/assets/generated/sg-attraction-clarke-quay.dim_800x500.jpg',
    location: 'River Valley',
  },
  {
    name: 'Haw Par Villa',
    description: "A unique and quirky theme park featuring over 1,000 statues and dioramas depicting scenes from Chinese mythology and folklore. A fascinating cultural experience unlike any other. Entry: approx. ₹500 per person.",
    image: '/assets/generated/sg-attraction-haw-par-villa.dim_800x500.jpg',
    location: 'Pasir Panjang',
  },
];

const hotels = [
  {
    name: 'Dream Lodge',
    category: 'Budget',
    price: '₹3,500 – ₹6,000/night',
    description: 'A well-reviewed budget hostel offering clean dormitory and private rooms in a central location. 3 min walk / 0.2 km from Lavender MRT Station (East-West Line).',
    rating: 3.9,
    image: '/assets/generated/sg-hotel-budget-dreamlodge.dim_800x500.jpg',
  },
  {
    name: 'ibis Singapore on Bencoolen',
    category: 'Mid-Range',
    price: '₹7,000 – ₹12,000/night',
    description: 'A reliable mid-range hotel in the heart of the city with modern rooms and excellent connectivity to major attractions. 4 min walk / 0.3 km from Bencoolen MRT Station (Downtown Line).',
    rating: 4.2,
    image: '/assets/generated/sg-hotel-midrange-ibis.dim_800x500.jpg',
  },
  {
    name: 'Village Hotel Bugis',
    category: 'Superior',
    price: '₹12,000 – ₹20,000/night',
    description: 'Contemporary hotel with spacious rooms, a swimming pool, and easy access to Bugis Street shopping and cultural attractions. 5 min walk / 0.4 km from Bugis MRT Station (East-West/Downtown Lines).',
    rating: 4.4,
    image: '/assets/generated/sg-hotel-superior-village.dim_800x500.jpg',
  },
  {
    name: 'Novotel Singapore Clarke Quay',
    category: 'Deluxe',
    price: '₹20,000 – ₹40,000/night',
    description: 'A stylish deluxe hotel overlooking the Singapore River with rooftop pool, multiple dining options, and vibrant Clarke Quay nightlife at its doorstep. 3 min walk / 0.2 km from Clarke Quay MRT Station (North-East Line).',
    rating: 4.6,
    image: '/assets/generated/sg-hotel-deluxe-novotel.dim_800x500.jpg',
  },
  {
    name: 'Marina Bay Sands Hotel',
    category: '5-Star Luxury',
    price: '₹50,000 – ₹1,50,000/night',
    description: 'The ultimate Singapore experience — three iconic towers topped by the SkyPark with the world-famous infinity pool overlooking the city. 5 min walk / 0.4 km from Bayfront MRT Station (Circle/Downtown Lines).',
    rating: 4.8,
    image: '/assets/generated/sg-hotel-fivestar-marina-bay-sands-hotel.dim_800x500.jpg',
  },
];

const foods = [
  { name: 'Chilli Crab', description: "Singapore's national dish — fresh mud crab cooked in a rich, spicy tomato-chilli sauce. Best enjoyed at East Coast Seafood Centre." },
  { name: 'Hainanese Chicken Rice', description: 'Poached or roasted chicken served with fragrant rice cooked in chicken broth, accompanied by chilli sauce and ginger paste.' },
  { name: 'Laksa', description: 'A spicy coconut milk noodle soup with prawns, fish cake, and tofu puffs. Katong Laksa is the most famous variant.' },
  { name: 'Char Kway Teow', description: 'Stir-fried flat rice noodles with prawns, Chinese sausage, eggs, and bean sprouts in a smoky wok hei sauce.' },
  { name: 'Satay', description: 'Grilled meat skewers served with peanut sauce, cucumber, and ketupat (rice cakes). Best at Lau Pa Sat hawker centre.' },
  { name: 'Kaya Toast', description: "A classic Singapore breakfast of toasted bread with kaya (coconut jam) and butter, served with soft-boiled eggs and kopi (local coffee)." },
  { name: 'Durian', description: "The 'King of Fruits' — a polarizing tropical fruit with a pungent aroma and rich, creamy flesh. A must-try for the adventurous." },
];

const transport = [
  { mode: 'MRT (Mass Rapid Transit)', description: "Singapore's world-class metro system covering the entire island efficiently. The EZ-Link card provides seamless travel across all lines." },
  { mode: 'Public Buses', description: 'Extensive bus network complementing the MRT, reaching every corner of Singapore. Same EZ-Link card works for buses.' },
  { mode: 'Grab (Ride-Hailing)', description: "Southeast Asia's leading ride-hailing app, widely used in Singapore for convenient door-to-door travel." },
  { mode: 'Taxis', description: 'Metered taxis are plentiful and reliable. Surcharges apply during peak hours, midnight, and from the airport.' },
  { mode: 'Cable Car', description: 'A scenic aerial cable car connecting Mount Faber to Sentosa Island, offering stunning views of the harbor.' },
  { mode: 'Sentosa Express', description: 'A light rail monorail connecting VivoCity to Sentosa Island, making resort access quick and easy.' },
];

export default function Singapore() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/assets/generated/singapore-attractions.dim_1200x600.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">The Lion City</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">Singapore</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">A dazzling city-state where futuristic architecture meets lush greenery and world-class cuisine</p>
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
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">February – April 🌤️</h3>
            <p className="text-muted-foreground leading-relaxed">The driest and most pleasant months to visit Singapore. Lower humidity and minimal rainfall make sightseeing and outdoor activities comfortable. Chinese New Year celebrations add festive color in February.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-teal">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">July – September 🎉</h3>
            <p className="text-muted-foreground leading-relaxed">A vibrant period with the Great Singapore Sale, National Day celebrations on August 9th, and the Formula 1 Singapore Grand Prix in September. Warm and occasionally rainy but full of events.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-muted-foreground">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">November – January 🌧️</h3>
            <p className="text-muted-foreground leading-relaxed">The northeast monsoon season brings heavier rainfall, especially in November and December. However, Christmas and New Year festivities light up Orchard Road and Marina Bay with spectacular decorations.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-blue-400">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Year-Round Destination 🌏</h3>
            <p className="text-muted-foreground leading-relaxed">Singapore's equatorial climate means it's warm (26–32°C) throughout the year. Being a city-state, most attractions are indoors or sheltered, making it a great destination regardless of the season.</p>
          </div>
        </div>
      </section>

      <DestinationContactCTA destination="Singapore" />
    </div>
  );
}
