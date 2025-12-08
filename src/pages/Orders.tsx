import { Header } from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Package, Clock, CheckCircle, Truck, ChefHat, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock orders for demo
const mockOrders = [
  {
    id: '1',
    items: ['Red Velvet Deluxe x2', 'Chocolate Intenso x1'],
    total: 37.30,
    status: 'delivered',
    date: '2025-11-15',
  },
  {
    id: '2',
    items: ['Morango com Chantilly x3'],
    total: 41.70,
    status: 'preparing',
    date: '2025-11-18',
  },
];

const statusConfig = {
  pending: {
    label: 'Pendente',
    icon: Clock,
    color: 'text-amber-600 bg-amber-100',
  },
  confirmed: {
    label: 'Confirmado',
    icon: CheckCircle,
    color: 'text-blue-600 bg-blue-100',
  },
  preparing: {
    label: 'Preparando',
    icon: ChefHat,
    color: 'text-purple-600 bg-purple-100',
  },
  ready: {
    label: 'Pronto',
    icon: Package,
    color: 'text-green-600 bg-green-100',
  },
  delivered: {
    label: 'Entregue',
    icon: Truck,
    color: 'text-emerald-600 bg-emerald-100',
  },
};

const Orders = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto flex min-h-[calc(100vh-80px)] items-center justify-center px-4 py-8">
          <div className="text-center">
            <div className="mb-4 flex h-20 w-20 mx-auto items-center justify-center rounded-full bg-muted">
              <Package className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Faça login para ver seus pedidos
            </h2>
            <p className="mt-2 max-w-sm mx-auto text-muted-foreground">
              Entre na sua conta para acompanhar o status dos seus pedidos
            </p>
            <Link to="/auth" className="mt-6 inline-block">
              <Button variant="hero" size="lg">
                Fazer Login
              </Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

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
          Voltar ao catálogo
        </Link>

        <h1 className="mb-8 font-display text-3xl font-bold text-foreground">
          Meus Pedidos
        </h1>

        {mockOrders.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <Package className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Nenhum pedido ainda
            </h2>
            <p className="mt-2 max-w-sm text-muted-foreground">
              Explore nosso catálogo e faça seu primeiro pedido
            </p>
            <Link to="/" className="mt-6">
              <Button variant="hero" size="lg">
                Ver Catálogo
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {mockOrders.map((order) => {
              const status = statusConfig[order.status as keyof typeof statusConfig];
              const StatusIcon = status.icon;

              return (
                <div
                  key={order.id}
                  className="rounded-2xl bg-card p-6 shadow-card transition-all hover:shadow-hover"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-display text-lg font-semibold text-foreground">
                          Pedido #{order.id}
                        </span>
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium',
                            status.color
                          )}
                        >
                          <StatusIcon className="h-3.5 w-3.5" />
                          {status.label}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {order.items.join(', ')}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {formatDate(order.date)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-xl font-bold text-primary">
                        {formatPrice(order.total)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;
