import Card from '@/components/common/Card.jsx';
import Button from '@/components/common/Button.jsx';
import { navItems } from '@/constants/navigation.js';

export default function ServiceCard({ service }) {
  return (
    <Card className="overflow-hidden p-0">
      <img src={service.image} alt={service.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
      <div className="p-6">
        <h3 className="text-xl font-extrabold">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted">{service.summary}</p>
        <Button to={`${navItems.services.path}#${service.id}`} variant="ghost" className="mt-4 px-0" icon>
          Learn more
        </Button>
      </div>
    </Card>
  );
}
