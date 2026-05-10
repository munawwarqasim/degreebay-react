import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, ShoppingBag, BookOpen, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/hooks/useCart';
import { formatPrice } from '@/config/associationFee';

const SuccessPage = () => {
  const { clearCart } = useCart();
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve simulated order details
    const storedOrder = localStorage.getItem('lastOrderDetails');
    if (storedOrder) {
      try {
        const parsedOrder = JSON.parse(storedOrder);
        setOrderDetails(parsedOrder);
        // Important: Clear the cart after successful payment recognition
        clearCart();
      } catch (e) {
        console.error("Failed to parse order details", e);
      }
    }
    setLoading(false);
    
    // Cleanup: We might want to remove this data after showing it once, 
    // but typically you keep it until the user leaves the page or starts a new session.
    // localStorage.removeItem('lastOrderDetails'); 
  }, [clearCart]);

  if (loading) {
     return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
     )
  }

  if (!orderDetails) {
    return (
        <div className="min-h-screen pt-24 pb-16 px-4 bg-background flex flex-col items-center justify-center text-center">
            <CheckCircle className="h-24 w-24 text-green-500 mb-6" />
            <h1 className="text-4xl font-bold text-foreground mb-4">Payment Successful!</h1>
            <p className="text-lg text-muted-foreground mb-8">Thank you for your payment.</p>
            <Button onClick={() => navigate('/')}>Return Home</Button>
        </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Order Confirmed - Edulease EdTech</title>
        <meta name="description" content="Thank you for your order." />
      </Helmet>

      <div className="min-h-screen bg-background py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-green-100 p-4 ring-8 ring-green-50 dark:bg-green-900/20 dark:ring-green-900/10">
              <CheckCircle className="h-16 w-16 text-green-600 dark:text-green-400" />
            </div>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl mb-4">
            Order Confirmed!
          </h1>
          <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto">
            Thank you, <span className="font-semibold text-foreground">{orderDetails.user.fullName}</span>. Your payment has been processed successfully. 
            A confirmation email has been sent to <span className="font-semibold text-foreground">{orderDetails.user.email}</span>.
          </p>

          <Card className="border-border bg-card/50 text-left mb-12 overflow-hidden shadow-lg">
            <div className="bg-secondary/30 px-6 py-4 border-b border-border flex justify-between items-center">
                <h3 className="text-lg font-semibold">Order Summary</h3>
                <span className="text-sm text-muted-foreground">{new Date(orderDetails.date).toLocaleDateString()}</span>
            </div>
            <CardContent className="p-6 space-y-6">
                <div className="divide-y divide-border">
                    {orderDetails.items.map((item, idx) => (
                        <div key={idx} className="py-4 flex justify-between items-center first:pt-0">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded bg-background border border-border overflow-hidden">
                                     <img src={item.product.image} alt={item.product.title} className="h-full w-full object-cover" />
                                </div>
                                <div>
                                    <p className="font-medium">{item.product.title}</p>
                                    <p className="text-sm text-muted-foreground">{item.variant.title} x {item.quantity}</p>
                                </div>
                            </div>
                            <p className="font-medium">
                                {formatPrice(item.variant.price_in_cents * item.quantity, orderDetails.currency)}
                            </p>
                        </div>
                    ))}
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-border font-bold text-lg">
                    <span>Total Paid</span>
                    <span className="text-primary text-xl">{formatPrice(orderDetails.total, orderDetails.currency)}</span>
                </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90" onClick={() => navigate('/')}>
              <ArrowRight className="h-4 w-4" />
              Continue Shopping
            </Button>
            <Button size="lg" variant="outline" className="gap-2" onClick={() => navigate('/programs')}>
              <BookOpen className="h-4 w-4" />
              View Programs
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SuccessPage;