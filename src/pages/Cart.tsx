import { Header } from '@/components/layout/Header';
import { CartItem } from '@/components/cart/CartItem';
import { CartSummary } from '@/components/cart/CartSummary';
import { useCart } from '@/contexts/CartContext';
import { ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Cart = () => {
  const { items, totalItems } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Back Link */}
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Continuar comprando
        </Link>

        <h1 className="mb-8 font-display text-3xl font-bold text-foreground">
          Meu Carrinho
        </h1>

        {totalItems === 0 ? (
          /* Empty State */
          <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Seu carrinho está vazio
            </h2>
            <p className="mt-2 max-w-sm text-muted-foreground">
              Explore nosso catálogo e adicione deliciosos cupcakes ao seu carrinho
            </p>
            <Link to="/" className="mt-6">
              <Button variant="hero" size="lg">
                Ver Catálogo
              </Button>
            </Link>
          </div>
        ) : (
          /* Cart Content */
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {items.map((item) => (
                  <CartItem
                    key={item.cupcake.id}
                    cupcake={item.cupcake}
                    quantity={item.quantity}
                  />
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <CartSummary />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;
