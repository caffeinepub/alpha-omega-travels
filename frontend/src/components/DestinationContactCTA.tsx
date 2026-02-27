import { Phone, Mail, MessageCircle } from 'lucide-react';

interface DestinationContactCTAProps {
  destination?: string;
}

export default function DestinationContactCTA({ destination }: DestinationContactCTAProps) {
  const destLabel = destination ?? 'your dream destination';
  const whatsappMsg = encodeURIComponent(
    `Hi! I'm interested in a tour to ${destLabel}. Please share details.`
  );

  return (
    <section className="py-16 bg-teal-dark text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-4 flex justify-center">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-gold/40 rounded-full px-5 py-2 text-gold text-sm font-semibold tracking-widest uppercase font-body">
            ✦ Expert Guidance ✦
          </span>
        </div>
        <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
          {destination ? `Plan Your Perfect ${destination} Itinerary` : 'Plan Your Perfect Itinerary'}
        </h2>
        <div className="w-16 h-1 gold-gradient mx-auto mb-6 rounded-full" />
        <p className="font-body text-white/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          For proper guidance, support, and full details of your itinerary, please contact us on
          WhatsApp, call us, or email us. Our travel experts are ready to craft your dream journey!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
          {/* WhatsApp */}
          <a
            href={`https://wa.me/917757903972?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 bg-white/10 hover:bg-green-600/80 border border-white/20 hover:border-green-400 rounded-2xl px-6 py-6 transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-full bg-green-500 group-hover:bg-green-400 flex items-center justify-center shadow-lg transition-colors">
              <MessageCircle size={28} className="text-white" />
            </div>
            <div>
              <div className="font-heading font-semibold text-white text-lg">WhatsApp</div>
              <div className="font-body text-white/70 text-sm mt-0.5">Chat with us instantly</div>
              <div className="font-body text-green-300 text-sm font-semibold mt-1">+91 77579 03972</div>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+917757903972"
            className="flex flex-col items-center gap-3 bg-white/10 hover:bg-gold/30 border border-white/20 hover:border-gold rounded-2xl px-6 py-6 transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center shadow-lg">
              <Phone size={28} className="text-white" />
            </div>
            <div>
              <div className="font-heading font-semibold text-white text-lg">Call Us</div>
              <div className="font-body text-white/70 text-sm mt-0.5">Speak to our experts</div>
              <div className="font-body text-gold text-sm font-semibold mt-1">+91 77579 03972</div>
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:travelsalphaomega@gmail.com"
            className="flex flex-col items-center gap-3 bg-white/10 hover:bg-teal/40 border border-white/20 hover:border-teal-light rounded-2xl px-6 py-6 transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-full bg-teal flex items-center justify-center shadow-lg group-hover:bg-teal-light transition-colors">
              <Mail size={28} className="text-white" />
            </div>
            <div>
              <div className="font-heading font-semibold text-white text-lg">Email Us</div>
              <div className="font-body text-white/70 text-sm mt-0.5">Send us your queries</div>
              <div className="font-body text-teal-light text-sm font-semibold mt-1 break-all">travelsalphaomega@gmail.com</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
