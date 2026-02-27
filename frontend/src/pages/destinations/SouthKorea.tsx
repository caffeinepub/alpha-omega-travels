import { Link } from '@tanstack/react-router';
import { MapPin, Star, Utensils, Train, Hotel, Calendar, ArrowLeft, Landmark } from 'lucide-react';
import DestinationContactCTA from '../../components/DestinationContactCTA';

const attractions = [
  {
    name: 'Gyeongbokgung Palace',
    description: 'The grandest of Seoul\'s Five Grand Palaces, built in 1395. The changing of the royal guard ceremony and the National Folk Museum within the grounds are highlights.',
    image: '/assets/generated/south-korea-hero.dim_1200x600.png',
    location: 'Seoul',
  },
  {
    name: 'Bukchon Hanok Village',
    description: 'A beautifully preserved traditional Korean village with hundreds of hanok (traditional houses) dating back to the Joseon Dynasty. A living museum in the heart of Seoul.',
    image: '/assets/generated/south-korea-hero.dim_1200x600.png',
    location: 'Seoul',
  },
  {
    name: 'N Seoul Tower (Namsan Tower)',
    description: 'An iconic communications tower atop Namsan Mountain offering panoramic views of Seoul. Famous for the love locks attached to the fence by couples.',
    image: '/assets/generated/south-korea-hero.dim_1200x600.png',
    location: 'Seoul',
  },
  {
    name: 'Gamcheon Culture Village, Busan',
    description: 'A colorful hillside village nicknamed the "Machu Picchu of Busan" with pastel-painted houses, murals, art installations, and narrow winding alleyways.',
    image: '/assets/generated/southkorea-busan.dim_800x500.png',
    location: 'Busan',
  },
  {
    name: 'Haeundae Beach, Busan',
    description: 'Korea\'s most famous beach, stretching 1.5 km with crystal-clear waters. Surrounded by luxury hotels, seafood restaurants, and the vibrant Haeundae district.',
    image: '/assets/generated/southkorea-busan.dim_800x500.png',
    location: 'Busan',
  },
  {
    name: 'Hallasan Volcano, Jeju Island',
    description: 'South Korea\'s highest peak at 1,950m, a dormant shield volcano at the center of Jeju Island. UNESCO World Heritage Site with stunning crater lake and diverse ecosystems.',
    image: '/assets/generated/southkorea-jeju.dim_800x500.png',
    location: 'Jeju Island',
  },
  {
    name: 'Seongsan Ilchulbong (Sunrise Peak)',
    description: 'A dramatic volcanic tuff cone rising from the sea on Jeju\'s eastern tip. The sunrise view from the summit is one of Korea\'s most spectacular natural sights.',
    image: '/assets/generated/southkorea-jeju.dim_800x500.png',
    location: 'Jeju Island',
  },
  {
    name: 'Bulguksa Temple, Gyeongju',
    description: 'A UNESCO World Heritage masterpiece of Buddhist architecture, built in 528 AD. The temple complex features stunning stone pagodas, bridges, and serene garden settings.',
    image: '/assets/generated/southkorea-attractions.dim_1200x600.png',
    location: 'Gyeongju',
  },
  {
    name: 'Dongdaemun Design Plaza (DDP)',
    description: 'A futuristic cultural complex designed by Zaha Hadid, hosting fashion shows, exhibitions, and markets. The night market here is one of Seoul\'s most vibrant.',
    image: '/assets/generated/south-korea-hero.dim_1200x600.png',
    location: 'Seoul',
  },
  {
    name: 'Myeongdong Shopping District',
    description: 'Seoul\'s most popular shopping and street food district, famous for K-beauty products, fashion, and an incredible array of street food stalls.',
    image: '/assets/generated/south-korea-hero.dim_1200x600.png',
    location: 'Seoul',
  },
  {
    name: 'Incheon Chinatown & Songdo',
    description: 'Incheon\'s historic Chinatown is Korea\'s only official Chinatown with authentic Chinese restaurants and architecture. Nearby Songdo is a futuristic smart city.',
    image: '/assets/generated/southkorea-attractions.dim_1200x600.png',
    location: 'Incheon',
  },
];

const hotels = [
  {
    name: 'Guesthouse Korea & Hostels',
    category: 'Budget',
    price: '₹1,500 – ₹3,500/night',
    description: 'Affordable guesthouses and hostels in Hongdae and Insadong neighborhoods, popular with backpackers. Many offer free breakfast and helpful staff.',
    rating: 4.0,
  },
  {
    name: 'Ibis Ambassador Seoul Insadong',
    category: 'Mid-Range',
    price: '₹5,000 – ₹9,000/night',
    description: 'Modern, comfortable hotel in the cultural heart of Seoul near Gyeongbokgung Palace and Insadong. Excellent value with good amenities.',
    rating: 4.3,
  },
  {
    name: 'Lotte City Hotel Myeongdong',
    category: 'Superior',
    price: '₹10,000 – ₹18,000/night',
    description: 'Well-located hotel in the heart of Myeongdong shopping district with comfortable rooms, multiple dining options, and easy subway access.',
    rating: 4.5,
  },
  {
    name: 'Park Hyatt Seoul',
    category: 'Deluxe',
    price: '₹25,000 – ₹45,000/night',
    description: 'Sophisticated luxury hotel in Gangnam with stunning city views, an indoor pool, world-class spa, and the acclaimed The Lounge & Bar.',
    rating: 4.8,
  },
  {
    name: 'The Shilla Seoul',
    category: '5-Star Luxury',
    price: '₹40,000 – ₹1,20,000/night',
    description: 'One of Korea\'s most prestigious hotels, set in a beautiful garden near Namsan Mountain. Impeccable service, multiple Michelin-starred restaurants, and a stunning outdoor pool.',
    rating: 4.9,
  },
];

const foods = [
  { name: 'Korean BBQ (Gogigui)', description: 'The quintessential Korean dining experience — grill marinated meats (bulgogi, galbi, samgyeopsal) at your table and wrap in lettuce with kimchi and sauces.' },
  { name: 'Bibimbap', description: 'A colorful bowl of rice topped with seasoned vegetables, egg, and gochujang (chili paste). Jeonju is famous for its authentic version of this national dish.' },
  { name: 'Tteokbokki', description: 'Spicy rice cakes in a fiery gochujang sauce — one of Korea\'s most beloved street foods. Available at pojangmacha (street food tents) throughout the country.' },
  { name: 'Pojangmacha Street Food', description: 'Orange-tented street food stalls serving soju, fried chicken, odeng (fish cake), and tteokbokki. A quintessential Korean street food and nightlife experience.' },
  { name: 'Samgyetang', description: 'A nourishing whole chicken stuffed with glutinous rice, ginseng, and jujube, slow-cooked in a clear broth. A traditional Korean health food especially popular in summer.' },
  { name: 'Japchae', description: 'Glass noodles stir-fried with colorful vegetables, mushrooms, and beef in a savory-sweet soy sauce. A staple at Korean celebrations and restaurants.' },
  { name: 'Haemul Pajeon (Seafood Pancake)', description: 'A crispy, savory pancake loaded with seafood and green onions. Best enjoyed with makgeolli (rice wine) on a rainy day — a beloved Korean tradition.' },
];

const transport = [
  { mode: 'Seoul Metro', description: 'One of the world\'s best subway systems with 9 lines covering all of Seoul and extending to Incheon and surrounding cities. The T-money card works on all public transport.' },
  { mode: 'KTX (Korea Train Express)', description: 'South Korea\'s high-speed rail network connecting Seoul to Busan in just 2.5 hours, and to other major cities. Comfortable, punctual, and affordable.' },
  { mode: 'Intercity Buses', description: 'Express buses connect all major cities at lower costs than KTX. The Express Bus Terminal in Seoul has services to every corner of the country.' },
  { mode: 'Taxis & Kakao T', description: 'Metered taxis are affordable and widely available. The Kakao T app (Korea\'s equivalent of Uber) makes booking easy with English language support.' },
  { mode: 'T-money Card', description: 'A rechargeable transit card that works on all public transport nationwide — subway, buses, and even some taxis. Available at convenience stores and subway stations.' },
  { mode: 'Jeju Domestic Flights', description: 'The Seoul (Gimpo) to Jeju route is one of the world\'s busiest air routes. Flights take just 1 hour and are very affordable, especially when booked in advance.' },
];

export default function SouthKorea() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('/assets/generated/south-korea-hero.dim_1200x600.png')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-gold font-medium text-sm uppercase tracking-widest mb-2">Land of Morning Calm</p>
          <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">South Korea</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">Ancient palaces, K-culture, cherry blossoms, and the vibrant streets of Seoul</p>
        </div>
      </section>

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link to="/international" className="inline-flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to International Tours
        </Link>
      </div>

      {/* Attractions */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
          <Landmark className="w-7 h-7 text-gold" /> Top Attractions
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

      {/* Hotels */}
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

      {/* Food */}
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

      {/* Transport */}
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

      {/* Best Time to Visit */}
      <section className="py-12 px-4 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl font-bold text-foreground mb-8 flex items-center gap-2">
          <Calendar className="w-7 h-7 text-gold" /> Best Time to Visit
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-gold">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Spring: March – May 🌸</h3>
            <p className="text-muted-foreground leading-relaxed">The most magical time to visit, with cherry blossoms (beot-kkot) transforming parks and streets into pink wonderlands. Mild temperatures and clear skies make it perfect for sightseeing. Yeouido Spring Flower Festival in Seoul is spectacular.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-teal">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Autumn: October – November 🍁</h3>
            <p className="text-muted-foreground leading-relaxed">The second most popular season with stunning autumn foliage turning mountains and parks into a blaze of red, orange, and gold. Cool, crisp weather is perfect for hiking and outdoor exploration. Seoraksan National Park is breathtaking.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-muted-foreground">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Summer: June – August ☀️</h3>
            <p className="text-muted-foreground leading-relaxed">Hot and humid with a monsoon season in July. However, summer brings vibrant festivals, beach season in Busan, and lush green landscapes. Boryeong Mud Festival in July is a unique and popular event.</p>
          </div>
          <div className="bg-card rounded-xl p-6 shadow-card border-l-4 border-blue-400">
            <h3 className="font-heading text-xl font-bold text-foreground mb-3">Winter: December – February ❄️</h3>
            <p className="text-muted-foreground leading-relaxed">Cold and dry with occasional snowfall creating beautiful winter landscapes. Ski resorts in Pyeongchang and Gangwon Province are excellent. Christmas and New Year celebrations are festive, and fewer tourists mean lower prices.</p>
          </div>
        </div>
      </section>

      <DestinationContactCTA destination="South Korea" />
    </div>
  );
}
