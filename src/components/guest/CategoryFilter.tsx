import { Category, categories } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CategoryFilterProps {
  selectedCategory: Category | 'all';
  onSelectCategory: (category: Category | 'all') => void;
}

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-lg py-4 -mx-4 px-4">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <Button
          variant={selectedCategory === 'all' ? 'default' : 'secondary'}
          size="sm"
          onClick={() => onSelectCategory('all')}
          className={cn(
            'rounded-full whitespace-nowrap transition-all',
            selectedCategory === 'all' && 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
          )}
        >
          ✨ All Items
        </Button>
        
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={selectedCategory === cat.id ? 'default' : 'secondary'}
            size="sm"
            onClick={() => onSelectCategory(cat.id)}
            className={cn(
              'rounded-full whitespace-nowrap transition-all',
              selectedCategory === cat.id && 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
            )}
          >
            {cat.icon} {cat.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
