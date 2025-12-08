import { useState, useMemo } from 'react';
import { Search, Filter, Loader2 } from 'lucide-react';
import { CupcakeCard } from './CupcakeCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Cupcake } from '@/lib/pocketbase';
import { cn } from '@/lib/utils';

interface CupcakeGridProps {
  cupcakes: Cupcake[];
  isLoading?: boolean;
}

const categories = ['Todos', 'Chocolate', 'Frutas', 'Especiais', 'Vegano'];

export function CupcakeGrid({ cupcakes, isLoading }: CupcakeGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredCupcakes = useMemo(() => {
    return cupcakes.filter((cupcake) => {
      const matchesSearch =
        cupcake.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cupcake.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'Todos' || cupcake.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [cupcakes, searchQuery, selectedCategory]);

  return (
    <section className="py-8">
      {/* Filters */}
      <div className="mb-8 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar cupcakes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 pl-12 text-base"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          <Filter className="mr-2 h-5 w-5 self-center text-muted-foreground" />
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'secondary'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'rounded-full',
                selectedCategory === category && 'shadow-button'
              )}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex min-h-[300px] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {/* Empty State */}
      {!isLoading && filteredCupcakes.length === 0 && (
        <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
          <div className="mb-4 text-6xl">🧁</div>
          <h3 className="font-display text-xl font-semibold text-foreground">
            Nenhum cupcake encontrado
          </h3>
          <p className="mt-2 text-muted-foreground">
            Tente ajustar seus filtros ou busca
          </p>
        </div>
      )}

      {/* Grid */}
      {!isLoading && filteredCupcakes.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCupcakes.map((cupcake, index) => (
            <CupcakeCard key={cupcake.id} cupcake={cupcake} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
