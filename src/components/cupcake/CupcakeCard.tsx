import { Plus, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Cupcake } from '@/lib/pocketbase';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface CupcakeCardProps {
  cupcake: Cupcake;
  index?: number;
}

export function CupcakeCard({ cupcake, index = 0 }: CupcakeCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(cupcake);
    toast.success(`${cupcake.name} adicionado ao carrinho!`, {
      icon: '🧁',
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <article
      className={cn(
        'group relative overflow-hidden rounded-2xl bg-card shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-hover',
        'animate-fade-up'
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-coral-light to-vanilla">
        <img
          src={cupcake.image}
          alt={cupcake.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Category Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
          {cupcake.category}
        </span>

        {/* Quick Add Button */}
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition-all duration-300 group-hover:bg-foreground/20 group-hover:opacity-100">
          <Button
            variant="hero"
            size="icon"
            className="h-14 w-14 rounded-full"
            onClick={handleAddToCart}
          >
            <Plus className="h-6 w-6" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
          {cupcake.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {cupcake.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-display text-xl font-bold text-primary">
            {formatPrice(cupcake.price)}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddToCart}
            className="gap-2"
          >
            <ShoppingCart className="h-4 w-4" />
            Adicionar
          </Button>
        </div>
      </div>
    </article>
  );
}
