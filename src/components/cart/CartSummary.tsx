import { CreditCard, Banknote, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const paymentMethods = [
  { id: 'pix', label: 'PIX', icon: QrCode },
  { id: 'card', label: 'Cartão', icon: CreditCard },
  { id: 'cash', label: 'Dinheiro', icon: Banknote },
];

export function CartSummary() {
  const { totalPrice, totalItems, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedPayment, setSelectedPayment] = useState('pix');
  const [isProcessing, setIsProcessing] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast.error('Faça login para continuar');
      navigate('/auth');
      return;
    }

    setIsProcessing(true);
    
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    clearCart();
    setIsProcessing(false);
    toast.success('Pedido realizado com sucesso! 🎉');
    navigate('/orders');
  };

  const deliveryFee = totalPrice > 50 ? 0 : 8.99;
  const finalTotal = totalPrice + deliveryFee;

  return (
    <div className="rounded-2xl bg-card p-6 shadow-card">
      <h2 className="font-display text-xl font-bold text-foreground">
        Resumo do Pedido
      </h2>

      {/* Summary Lines */}
      <div className="mt-6 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal ({totalItems} itens)</span>
          <span className="font-medium">{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Taxa de entrega</span>
          <span className={cn('font-medium', deliveryFee === 0 && 'text-green-600')}>
            {deliveryFee === 0 ? 'Grátis' : formatPrice(deliveryFee)}
          </span>
        </div>
        {deliveryFee > 0 && (
          <p className="text-xs text-muted-foreground">
            Faltam {formatPrice(50 - totalPrice)} para frete grátis
          </p>
        )}
        <div className="border-t border-border pt-3">
          <div className="flex justify-between">
            <span className="font-display text-lg font-bold">Total</span>
            <span className="font-display text-xl font-bold text-primary">
              {formatPrice(finalTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mt-6">
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          Forma de Pagamento
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <button
                key={method.id}
                onClick={() => setSelectedPayment(method.id)}
                className={cn(
                  'flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all',
                  selectedPayment === method.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                )}
              >
                <Icon
                  className={cn(
                    'h-5 w-5',
                    selectedPayment === method.id
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  )}
                />
                <span
                  className={cn(
                    'text-xs font-medium',
                    selectedPayment === method.id
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  )}
                >
                  {method.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Checkout Button */}
      <Button
        variant="hero"
        size="xl"
        className="mt-6 w-full"
        onClick={handleCheckout}
        disabled={isProcessing || totalItems === 0}
      >
        {isProcessing ? 'Processando...' : 'Finalizar Pedido'}
      </Button>

      {!isAuthenticated && (
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Você precisará fazer login para continuar
        </p>
      )}
    </div>
  );
}
