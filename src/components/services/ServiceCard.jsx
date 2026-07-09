import Card from '@/components/common/Card.jsx';
import Button from '@/components/common/Button.jsx';
import { navItems } from '@/constants/navigation.js';

export default function ServiceCard({ service }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0">
      <div className="overflow-hidden">
        <img src={service.image} alt={service.title} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold">{service.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted">{service.summary}</p>
        <Button to={`${navItems.services.path}#${service.id}`} variant="ghost" className="mt-4 px-0" icon>
          Learn more
        </Button>
      </div>
    </Card>
  );
}
