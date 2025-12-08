import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { Cupcake } from '@/lib/pocketbase';

interface CartItemProps {
  cupcake: Cupcake;
  quantity: number;
}

export function CartItem({ cupcake, quantity }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <div className="flex gap-4 rounded-xl bg-card p-4 shadow-card">
      {/* Image */}
      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-coral-light to-vanilla">
        <img
          src={cupcake.image}
          alt={cupcake.name}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">
            {cupcake.name}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{cupcake.category}</p>
        </div>

        <div className="flex items-center justify-between">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(cupcake.id, quantity - 1)}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8"
              onClick={() => updateQuantity(cupcake.id, quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-display text-lg font-bold text-primary">
              {formatPrice(cupcake.price * quantity)}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatPrice(cupcake.price)} cada
            </p>
          </div>
        </div>
      </div>

      {/* Remove Button */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 flex-shrink-0 self-start text-muted-foreground hover:text-destructive"
        onClick={() => removeFromCart(cupcake.id)}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
