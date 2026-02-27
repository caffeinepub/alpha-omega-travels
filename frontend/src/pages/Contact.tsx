import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useSubmitInquiry } from '../hooks/useQueries';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const destinations = [
  'Goa (Specialty)',
  'Kashmir',
  'Shimla',
  'Kullu Manali',
  'Chandigarh',
  'Delhi',
  'Bangalore',
  'Mysore',
  'Ooty',
  'Kodaikanal',
  'Singapore',
  'Hong Kong',
  'Japan',
  'Dubai',
  'Maldives',
  'Sri Lanka',
  'Thailand',
  'South Korea',
  'Bangkok',
  'Bali',
  'Couple Tour',
  'Family Tour',
  'Group Tour',
  'Adventure Tour',
  'Honeymoon Package',
  'Custom Package',
];

// WhatsApp SVG icon component
function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.003 2.667C8.637 2.667 2.667 8.637 2.667 16c0 2.363.627 4.674 1.817 6.693L2.667 29.333l6.82-1.787A13.27 13.27 0 0 0 16.003 29.333C23.37 29.333 29.333 23.363 29.333 16S23.37 2.667 16.003 2.667zm0 2.4c5.96 0 10.93 4.97 10.93 10.933s-4.97 10.933-10.93 10.933a10.9 10.9 0 0 1-5.567-1.527l-.397-.24-4.047 1.06 1.08-3.94-.267-.413A10.9 10.9 0 0 1 5.07 16c0-5.963 4.97-10.933 10.933-10.933zm-3.12 5.2c-.24 0-.627.09-.957.44-.33.35-1.26 1.23-1.26 3s1.29 3.48 1.47 3.72c.18.24 2.52 3.84 6.12 5.24.857.37 1.523.59 2.043.757.857.273 1.637.233 2.253.14.687-.1 2.117-.867 2.417-1.703.3-.837.3-1.553.21-1.703-.09-.15-.33-.24-.69-.42-.36-.18-2.117-1.043-2.447-1.163-.33-.12-.57-.18-.81.18-.24.36-.927 1.163-1.137 1.403-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.897-1.787-1.07-.953-1.793-2.13-2.003-2.49-.21-.36-.023-.553.157-.733.163-.163.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.953-1.11-2.673-.293-.703-.59-.607-.81-.617-.21-.01-.45-.013-.69-.013z" />
    </svg>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const { mutate: submitInquiry, isPending } = useSubmitInquiry();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry(
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        destinationOfInterest: formData.destination,
        message: formData.message,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setFormData({ name: '', email: '', phone: '', destination: '', message: '' });
        },
      }
    );
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 bg-teal-dark flex items-center justify-center">
        <div className="text-center px-4">
          <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase">
            Get In Touch
          </span>
          <h1 className="font-heading font-black text-5xl md:text-6xl text-white mt-2 mb-4 drop-shadow-lg">
            Contact Us
          </h1>
          <div className="w-20 h-1 gold-gradient mx-auto mb-4 rounded-full" />
          <p className="font-body text-lg text-white/85 max-w-xl mx-auto">
            Ready to plan your dream trip? Reach out and our travel experts will craft the perfect itinerary for you.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {/* Phone */}
            <a
              href="tel:+917757903972"
              className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 group"
            >
              <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                <Phone size={22} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-semibold text-foreground mb-1">Phone</div>
                <div className="font-body text-sm text-muted-foreground group-hover:text-gold transition-colors">
                  +91 77579 03972
                </div>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/917757903972"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 group"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: '#25D366' }}
              >
                <WhatsAppIcon size={22} />
              </div>
              <div>
                <div className="font-heading font-semibold text-foreground mb-1">WhatsApp</div>
                <div className="font-body text-sm text-muted-foreground group-hover:text-gold transition-colors">
                  +91 77579 03972
                </div>
                <div className="font-body text-xs text-muted-foreground mt-0.5">Chat with us instantly</div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:travelsalphaomega@gmail.com"
              className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 group"
            >
              <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center shrink-0 shadow-gold">
                <Mail size={22} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-semibold text-foreground mb-1">Email</div>
                <div className="font-body text-sm text-muted-foreground group-hover:text-gold transition-colors break-all">
                  travelsalphaomega@gmail.com
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 shadow-card">
              <div className="w-12 h-12 rounded-full bg-teal flex items-center justify-center shrink-0">
                <MapPin size={22} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-semibold text-foreground mb-1">Location</div>
                <div className="font-body text-sm text-muted-foreground">
                  Pradhikaran Nigdi, Pune, Maharashtra
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4 shadow-card">
              <div className="w-12 h-12 rounded-full bg-teal flex items-center justify-center shrink-0">
                <Clock size={22} className="text-white" />
              </div>
              <div>
                <div className="font-heading font-semibold text-foreground mb-1">Working Hours</div>
                <div className="font-body text-sm text-muted-foreground">Mon–Sat: 9:00 AM – 7:00 PM</div>
              </div>
            </div>

            {/* Quick Call CTA */}
            <div className="bg-teal-dark rounded-2xl p-6 flex flex-col justify-center items-start gap-3 shadow-card">
              <div className="font-heading font-semibold text-white text-lg">Quick Connect</div>
              <p className="font-body text-sm text-white/70">Reach us instantly via call or WhatsApp</p>
              <div className="flex flex-col gap-2 w-full">
                <a
                  href="tel:+917757903972"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 gold-gradient text-white font-body text-sm font-semibold rounded-full shadow-gold hover:shadow-lg transition-all duration-200"
                >
                  <Phone size={14} /> Call Now
                </a>
                <a
                  href="https://wa.me/917757903972"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-white font-body text-sm font-semibold rounded-full transition-all duration-200 hover:opacity-90"
                  style={{ backgroundColor: '#25D366' }}
                >
                  <WhatsAppIcon size={14} /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <span className="font-body text-sm font-semibold text-gold tracking-widest uppercase">
                Send a Message
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-2 mb-3">
                Plan Your Dream Trip
              </h2>
              <div className="section-divider w-16 mx-auto rounded-full" />
            </div>

            {submitted ? (
              <div className="bg-card border border-border rounded-3xl p-12 text-center shadow-card">
                <CheckCircle size={56} className="text-teal mx-auto mb-4" />
                <h3 className="font-heading font-bold text-2xl text-foreground mb-3">
                  Inquiry Received!
                </h3>
                <p className="font-body text-muted-foreground mb-6">
                  Thank you for reaching out! Our travel experts will contact you within 24 hours to discuss your dream trip.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  className="gold-gradient text-white font-body font-semibold rounded-full px-8 border-0"
                >
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border rounded-3xl p-8 md:p-10 shadow-card space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-body font-medium text-foreground">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="font-body rounded-xl border-border focus:border-gold focus:ring-gold/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-body font-medium text-foreground">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="font-body rounded-xl border-border focus:border-gold focus:ring-gold/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="font-body font-medium text-foreground">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="font-body rounded-xl border-border focus:border-gold focus:ring-gold/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="font-body font-medium text-foreground">
                    Destination of Interest *
                  </Label>
                  <Select
                    value={formData.destination}
                    onValueChange={(val) => setFormData((prev) => ({ ...prev, destination: val }))}
                    required
                  >
                    <SelectTrigger className="font-body rounded-xl border-border">
                      <SelectValue placeholder="Select a destination or tour type" />
                    </SelectTrigger>
                    <SelectContent>
                      {destinations.map((dest) => (
                        <SelectItem key={dest} value={dest} className="font-body">
                          {dest}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-body font-medium text-foreground">
                    Message / Requirements
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your travel plans, group size, preferred dates, budget range (Economy / Deluxe / Premium / Ultra Luxury), and any special requirements..."
                    rows={5}
                    className="font-body rounded-xl border-border focus:border-gold focus:ring-gold/20 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isPending || !formData.destination}
                  className="w-full gold-gradient text-white font-body font-semibold rounded-full py-3 text-base border-0 shadow-gold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isPending ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send size={16} /> Send Inquiry
                    </span>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
