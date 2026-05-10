import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart as ShoppingCartIcon } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';

const CartSummaryModal = ({ onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
  const navigate = useNavigate();

  const handleProceedToCheckout = () => {
    if (onClose) onClose();
    navigate('/checkout');
  };

  const formatINR = (amountInCents) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amountInCents / 100);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow overflow-y-auto space-y-4 p-1">
        {cartItems.length === 0 ? (
          <div className="text-center text-gray-400 h-64 flex flex-col items-center justify-center">
            <ShoppingCartIcon size={48} className="mb-4 opacity-50" />
            <p>Your cart is empty.</p>
            <Button 
                onClick={onClose} 
                variant="link" 
                className="mt-2 text-primary"
            >
                Start Shopping
            </Button>
          </div>
        ) : (
          cartItems.map(item => (
            <div key={item.variant.id} className="flex items-center gap-4 bg-secondary/20 p-3 rounded-lg border border-border">
              <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-border">
                <img 
                    src={item.product.image} 
                    alt={item.product.title} 
                    className="h-full w-full object-cover object-center" 
                />
              </div>
              <div className="flex flex-1 flex-col">
                <div>
                  <div className="flex justify-between text-base font-medium text-foreground">
                    <h3 className="line-clamp-1 mr-2">{item.product.title}</h3>
                    <p className="ml-4 whitespace-nowrap">
                        {formatINR(item.variant.sale_price_in_cents ?? item.variant.price_in_cents)}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{item.variant.title}</p>
                </div>
                <div className="flex flex-1 items-end justify-between text-sm">
                    <div className="flex items-center border border-border rounded-md bg-background">
                        <button 
                            onClick={() => updateQuantity(item.variant.id, Math.max(1, item.quantity - 1))}
                            className="px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-l-md"
                        >
                            -
                        </button>
                        <span className="px-2 font-medium text-foreground">{item.quantity}</span>
                        <button 
                            onClick={() => updateQuantity(item.variant.id, item.quantity + 1)}
                            className="px-2 py-1 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-r-md"
                        >
                            +
                        </button>
                    </div>
                    <button
                        type="button"
                        onClick={() => removeFromCart(item.variant.id)}
                        className="font-medium text-red-400 hover:text-red-300 transition-colors"
                    >
                        Remove
                    </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="border-t border-border pt-4 mt-4">
          <div className="flex justify-between text-base font-medium text-foreground mb-4">
            <p>Subtotal</p>
            <p>{formatINR(getCartTotal())}</p>
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground mb-4">
            Shipping and taxes calculated at checkout.
          </p>
          <div className="mt-6">
            <Button 
                onClick={handleProceedToCheckout}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold shadow-lg"
            >
              Proceed to Checkout
            </Button>
          </div>
          <div className="mt-6 flex justify-center text-center text-sm text-muted-foreground">
            <p>
              or{' '}
              <button
                type="button"
                className="font-medium text-primary hover:text-primary/80"
                onClick={onClose}
              >
                Continue Shopping
                <span aria-hidden="true"> &rarr;</span>
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartSummaryModal;