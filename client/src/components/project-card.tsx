import { Button } from '@/components/ui/button';
import { usePortfolioState } from '@/hooks/use-portfolio-state';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  icon: string;
}

export function ProjectCard({ title, description, tags, icon }: ProjectCardProps) {
  const { t } = usePortfolioState();

  const handleViewDetails = () => {
    // TODO: Implement project details modal or navigation
    console.log(`Viewing details for ${title}`);
  };

  return (
    <article className="glass rounded-xl overflow-hidden transition-all duration-[350ms] ease-in-out hover:translate-y-[-8px] hover:shadow-xl">
      <div className="w-full h-48 bg-gradient-to-br from-primary-warm to-secondary-chocolate flex items-center justify-center text-4xl text-white">
        {icon}
      </div>
      <div className="p-lg">
        <h3 className="text-xl font-semibold mb-sm text-accent-red">{title}</h3>
        <p className="mb-md opacity-90 text-neutral-wheat dark:text-white">{description}</p>
        <div className="flex flex-wrap gap-xs mb-lg">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-sm py-xs bg-accent-red/20 text-accent-red rounded-sm text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
        <Button
          onClick={handleViewDetails}
          className="w-full bg-accent-red hover:bg-accent-red/90 text-white transition-all duration-150 hover:translate-y-[-2px]"
          data-testid={`button-view-details-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {t.viewDetails}
        </Button>
      </div>
    </article>
  );
}
