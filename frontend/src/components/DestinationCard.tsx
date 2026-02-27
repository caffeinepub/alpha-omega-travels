interface DestinationCardProps {
  image: string;
  name: string;
  description: string;
  badge?: string;
  badgeColor?: 'gold' | 'teal';
}

export default function DestinationCard({
  image,
  name,
  description,
  badge,
  badgeColor = 'gold',
}: DestinationCardProps) {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover cursor-pointer border border-border">
      <div className="relative overflow-hidden h-52">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge && (
          <span
            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-body font-semibold text-white shadow-sm ${
              badgeColor === 'gold' ? 'gold-gradient' : 'teal-gradient'
            }`}
          >
            {badge}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5">
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2 group-hover:text-gold transition-colors">
          {name}
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
