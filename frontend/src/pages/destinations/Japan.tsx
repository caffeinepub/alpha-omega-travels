import { Link } from '@tanstack/react-router';
import { MapPin, Star, Utensils, Train, Hotel, Calendar, ArrowLeft } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  {
    name: 'Senso-ji Temple',
    description: "Tokyo's oldest and most significant Buddhist temple, dating back to 628 AD. The Nakamise shopping street leading to the temple is lined with traditional shops. Entry: Free (inner hall ₹0; some special areas ₹200 approx.)",
    image: '/assets/generated/japan-attraction-sensoji.dim_800x500.jpg',
    location: 'Tokyo (Asakusa)',
  },
  {
    name: 'Mount Fuji',
    description: "Japan's iconic snow-capped volcano and the country's highest peak at 3,776m. A UNESCO World Heritage Site offering breathtaking views and hiking trails. Entry: Free (5th Station access); climbing fee approx. ₹1,800 per person (July–Sept).",
    image: '/assets/generated/japan-attraction-mtfuji.dim_800x500.jpg',
    location: 'Shizuoka/Yamanashi',
  },
  {
    name: 'Fushimi Inari Shrine',
    description: "Famous for its thousands of vermilion torii gates winding through the forested hills of Kyoto. One of Japan's most iconic and photographed landmarks. Entry: Free.",
    image: '/assets/generated/japan-attraction-fushimiinari.dim_800x500.jpg',
    location: 'Kyoto',
  },
  {
    name: 'Arashiyama Bamboo Grove',
    description: "A magical forest of towering bamboo stalks creating a natural tunnel effect. One of Kyoto's most serene and photogenic spots. Entry: Free.",
    image: '/assets/generated/japan-attraction-arashiyama.dim_800x500.jpg',
    location: 'Kyoto',
  },
  {
    name: 'Osaka Castle',
    description: 'A magnificent 16th-century castle surrounded by beautiful gardens and a moat. The castle tower offers panoramic views of Osaka city. Entry: approx. ₹1,200 per person (castle tower museum).',
    image: '/assets/generated/japan-attraction-osakascastle.dim_800x500.jpg',
    location: 'Osaka',
  },
  {
    name: 'Dotonbori',
    description: "Osaka's most famous entertainment district, known for its dazzling neon signs, giant mechanical crabs, and incredible street food. Entry: Free.",
    image: '/assets/generated/japan-attraction-dotonbori.dim_800x500.jpg',
    location: 'Osaka',
  },
  {
    name: 'Shibuya Crossing',
    description: "The world's busiest pedestrian crossing, surrounded by neon lights and giant screens. A symbol of modern Tokyo's energy and vibrancy. Entry: Free.",
    image: '/assets/generated/japan-attraction-shibuya.dim_800x500.jpg',
    location: 'Tokyo',
  },
  {
    name: 'Hiroshima Peace Memorial',
    description: 'A powerful reminder of the atomic bombing of 1945, now a symbol of peace and resilience. The Peace Memorial Museum offers a deeply moving experience. Entry: approx. ₹130 per person (museum).',
    image: '/assets/generated/japan-attraction-hiroshima.dim_800x500.jpg',
    location: 'Hiroshima',
  },
  {
    name: 'Nara Deer Park',
    description: 'Home to over 1,200 freely roaming deer considered sacred messengers of the gods. Visitors can feed and interact with these gentle animals. Entry: Free (Todai-ji temple approx. ₹650 per person).',
    image: '/assets/generated/japan-attraction-nara.dim_800x500.jpg',
    location: 'Nara',
  },
  {
    name: 'Hakone',
    description: 'A scenic mountain resort town famous for its hot springs (onsen), views of Mount Fuji, and the open-air museum. Perfect for a relaxing retreat. Entry: approx. ₹2,800 per person (Hakone Open-Air Museum).',
    image: '/assets/generated/japan-attraction-hakone.dim_800x500.jpg',
    location: 'Kanagawa',
  },
  {
    name: 'Nikko Tosho-gu Shrine',
    description: "A lavishly decorated UNESCO World Heritage shrine complex dedicated to Tokugawa Ieyasu, the founder of the Edo shogunate. Surrounded by ancient cedar forests. Entry: approx. ₹1,500 per person.",
    image: '/assets/generated/japan-attraction-nikko.dim_800x500.jpg',
    location: 'Nikko, Tochigi',
  },
  {
    name: 'Tokyo Skytree',
    description: "The world's tallest tower at 634m, offering spectacular panoramic views of Tokyo and beyond on clear days. Entry: approx. ₹2,200 per person (Tembo Deck); ₹3,200 (Tembo Galleria).",
    image: '/assets/generated/japan-attraction-tokyoskytree.dim_800x500.jpg',
    location: 'Tokyo (Asakusa)',
  },
  {
    name: 'Kinkaku-ji (Golden Pavilion)',
    description: "Kyoto's most iconic Zen Buddhist temple, its top two floors covered entirely in gold leaf and reflected in the surrounding pond. A UNESCO World Heritage Site. Entry: approx. ₹500 per person.",
    image: '/assets/generated/japan-attraction-kinkakuji.dim_800x500.jpg',
    location: 'Kyoto',
  },
];

const hotels = [
  {
    name: 'Capsule Hotel Anshin Oyado',
    category: 'Budget',
    price: '₹1,500 – ₹2,500/night',
    description: 'A uniquely Japanese experience with compact capsule pods, shared facilities, and central locations in major cities. 3 min walk / 0.2 km from Shinjuku Station (JR/Tokyo Metro).',
    rating: 4.0,
    image: '/assets/generated/japan-hotel-budget-capsule.dim_800x500.jpg',
  },
  {
    name: 'Dormy Inn Chain',
    category: 'Mid-Range',
    price: '₹4,000 – ₹7,000/night',
    description: 'Popular business hotel chain offering comfortable rooms, natural hot spring baths, and complimentary late-night ramen. 5 min walk / 0.4 km from Namba Station (Osaka Metro).',
    rating: 4.3,
    image: '/assets/generated/japan-hotel-midrange.dim_800x500.jpg',
  },
  {
    name: 'APA Hotel Tokyo',
    category: 'Superior',
    price: '₹7,000 – ₹12,000/night',
    description: 'Modern hotel chain with well-appointed rooms, excellent locations near major attractions, and reliable amenities. 4 min walk / 0.3 km from Asakusa Station (Tokyo Metro/Tobu).',
    rating: 4.4,
    image: '/assets/generated/japan-hotel-superior.dim_800x500.jpg',
  },
  {
    name: 'Hyatt Regency Kyoto',
    category: 'Deluxe',
    price: '₹18,000 – ₹30,000/night',
    description: 'Elegant hotel blending contemporary design with traditional Japanese aesthetics, located near Sanjusangendo Temple. 8 min walk / 0.6 km from Shichijo Station (Keihan Line).',
    rating: 4.7,
    image: '/assets/generated/japan-hotel-deluxe.dim_800x500.jpg',
  },
  {
    name: 'Luxury Ryokan Tawaraya',
    category: '5-Star Luxury',
    price: '₹45,000 – ₹1,20,000/night',
    description: 'An exquisite traditional Japanese inn (ryokan) in Kyoto offering tatami rooms, kaiseki cuisine, and impeccable omotenashi hospitality. 10 min walk / 0.8 km from Karasuma-Oike Station (Kyoto Subway).',
    rating: 4.9,
    image: '/assets/generated/japan-hotel-luxury-ryokan.dim_800x500.jpg',
  },
];

const foods = [
  { name: 'Sushi & Sashimi', description: 'Fresh raw fish and seafood served over vinegared rice. Best experienced at Tsukiji Outer Market in Tokyo.' },
  { name: 'Ramen', description: 'Rich noodle soup with regional variations — Sapporo miso, Hakata tonkotsu, Tokyo shoyu. A must-try comfort food.' },
  { name: 'Takoyaki', description: "Osaka's famous octopus balls — crispy outside, gooey inside, topped with bonito flakes and special sauce." },
  { name: 'Tempura', description: 'Lightly battered and deep-fried seafood and vegetables, best enjoyed at a traditional tempura restaurant.' },
  { name: 'Wagyu Beef', description: 'World-renowned Japanese beef known for its exceptional marbling and melt-in-your-mouth texture.' },
  { name: 'Matcha Sweets', description: 'Green tea-flavored desserts including mochi, parfaits, and soft-serve ice cream found throughout Kyoto.' },
  { name: 'Yakitori', description: 'Grilled chicken skewers seasoned with tare sauce or salt, enjoyed at izakayas (Japanese pubs).' },
];

const transport = [
  { mode: 'Shinkansen (Bullet Train)', description: "Japan's iconic high-speed rail network connecting major cities at speeds up to 320 km/h. The JR Pass offers unlimited travel." },
  { mode: 'Tokyo Metro & Subway', description: 'Extensive and punctual subway network covering all major attractions. IC cards (Suica/Pasmo) make travel seamless.' },
  { mode: 'JR Pass', description: 'A cost-effective rail pass for tourists covering most JR trains, including Shinkansen. Available for 7, 14, or 21 days.' },
  { mode: 'Buses', description: 'Highway buses connect cities at lower costs than Shinkansen. Local buses serve areas not covered by trains.' },
  { mode: 'Taxis', description: 'Clean and reliable but expensive. Taxi doors open automatically. Useful for late-night travel or luggage-heavy trips.' },
  { mode: 'Rental Bicycles', description: 'Many cities offer bicycle rentals, especially in Kyoto where cycling is a popular way to explore temples and shrines.' },
];

export default function Japan() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/assets/generated/japan-attractions.dim_1200x600.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">Land of the Rising Sun</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">Japan</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">Ancient traditions meet ultra-modern innovation in this extraordinary island nation</p>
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
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Spring (March – May) 🌸</h3>
            <p className="text-muted-foreground leading-relaxed">The most popular season, famous for cherry blossom (sakura) season in late March to early April. Mild temperatures and stunning pink blooms make this the ideal time to visit Kyoto, Tokyo, and Osaka.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-teal">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Autumn (October – November) 🍁</h3>
            <p className="text-muted-foreground leading-relaxed">The second most popular season with spectacular autumn foliage (koyo). Comfortable temperatures and vibrant red, orange, and yellow leaves transform parks and temple gardens into breathtaking landscapes.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-muted-foreground">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Summer (June – August) ☀️</h3>
            <p className="text-muted-foreground leading-relaxed">Hot and humid with a rainy season (tsuyu) in June-July. However, summer brings vibrant festivals (matsuri), fireworks displays, and the opportunity to climb Mount Fuji (open July-September).</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-blue-400">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Winter (December – February) ❄️</h3>
            <p className="text-muted-foreground leading-relaxed">Cold but magical, especially in Hokkaido for skiing and snow festivals. Fewer crowds at major attractions, and the chance to experience traditional New Year celebrations and illumination events.</p>
          </div>
        </div>
      </section>

      <DestinationContactCTA destination="Japan" />
    </div>
  );
}
