import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { useCart } from '@/hooks/useCart';
import { Shield, CreditCard, Loader2, ArrowLeft, ShoppingBag, ExternalLink, CheckCircle, Unlock } from 'lucide-react';
import { motion } from 'framer-motion';

const CheckoutPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { cartItems, getCartTotal } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: ''
  });
  const [errors, setErrors] = useState({});

  const totalAmount = getCartTotal();

  const validateForm = () => {
    let newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required";
    
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!formData.email.trim()) {
        newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
    }

    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!formData.phone.trim()) {
        newErrors.phone = "Phone Number is required";
    } else if (!phoneRegex.test(formData.phone)) {
        newErrors.phone = "Please enter a valid phone number (min 10 digits)";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
        toast({
            title: "Validation Error",
            description: "Please check the highlighted fields.",
            variant: "destructive"
        });
        return;
    }

    if (cartItems.length === 0) {
        toast({
            title: "Cart is empty",
            description: "Please add items to your cart before checking out.",
            variant: "destructive"
        });
        return;
    }

    setIsProcessing(true);
    
    // Simulating processing delay for UX
    setTimeout(() => {
        // Redirect to Razorpay payment link as per requirements
        window.location.href = "https://razorpay.me/@eduleaseedtech";
        setIsProcessing(false); 
    }, 1500);
  };

  if (cartItems.length === 0) {
      return (
        <div className="min-h-screen pt-24 pb-16 px-4 bg-background flex flex-col items-center justify-center text-center">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
            <h1 className="text-3xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">Looks like you haven't added any items to your cart yet.</p>
            <Button onClick={() => navigate('/programs')} className="bg-primary text-white">
                View Programs
            </Button>
        </div>
      );
  }

  // Helper for static INR formatting
  const formatINR = (amountInCents) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amountInCents / 100);
  };

  const benefits = [
    {
      icon: CheckCircle,
      text: "The payment confirms your institutional membership and initiates your active affiliation."
    },
    {
      icon: Shield,
      text: "Secure completion provides immediate access to exclusive services and platform capabilities."
    },
    {
      icon: Unlock,
      text: "Your membership is activated upon successful payment, enabling full participation and privileges."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Checkout - Edulease EdTech</title>
        <meta name="description" content="Securely complete your purchase." />
      </Helmet>

      <div className="min-h-screen bg-background py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Button 
            variant="ghost" 
            className="mb-6 pl-0 hover:bg-transparent hover:text-primary"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Store
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col h-full"
            >
              <Card className="border-border bg-card shadow-sm h-full">
                <CardHeader>
                  <CardTitle className="text-2xl">Payment Summary</CardTitle>
                  <CardDescription className="text-sm text-muted-foreground pt-2">
                    <p className="py-1"> • The payment confirms your institutional membership and initiates your active affiliation.</p>
                    <p className="py-1"> • Secure completion provides immediate access to exclusive services and platform capabilities.</p>
                    <p className="py-1"> • Your membership is activated upon successful payment, enabling full participation and privileges.</p>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                    {cartItems.map((item) => (
                      <div key={item.variant.id} className="flex gap-4 py-4 border-b border-border/50 last:border-0">
                        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-border bg-secondary/30">
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-center">
                          <div>
                            <div className="flex justify-between text-base font-medium text-foreground">
                              <h3 className="line-clamp-2 mr-2">{item.product.title}</h3>
                              <p className="whitespace-nowrap font-bold">
                                {formatINR((item.variant.sale_price_in_cents ?? item.variant.price_in_cents) * item.quantity)}
                              </p>
                            </div>
                            {/* Variant title/Annual Fee label removed as requested */}
                          </div>
                          {/* Simplified UI: No quantity controls as requested */}
                          <div className="flex flex-1 items-end justify-between text-sm mt-2">
                            <p className="text-muted-foreground font-medium bg-secondary px-2 py-0.5 rounded">
                                Quantity: {item.quantity} (Fixed)
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                   <div className="pt-4 border-t border-border space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="font-medium">{formatINR(totalAmount)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Taxes & Fees</span>
                            <span className="font-medium text-muted-foreground italic">Included if applicable</span>
                        </div>
                        <div className="pt-4 flex justify-between items-center border-t border-border/50 mt-2">
                            <span className="text-lg font-bold">Total Amount</span>
                            <span className="text-2xl font-bold text-primary">{formatINR(totalAmount)}</span>
                        </div>
                   </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Customer Details Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-border bg-card shadow-lg sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Payer Details
                  </CardTitle>
                  <CardDescription>Enter your information to continue</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <form onSubmit={handleCheckout} className="space-y-4">
                      <div className="space-y-2">
                          <Label htmlFor="fullName" className="flex justify-between">
                            Full Name <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id="fullName" 
                            name="fullName" 
                            placeholder="John Doe" 
                            value={formData.fullName} 
                            onChange={handleInputChange}
                            className={`bg-background ${errors.fullName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                          />
                          {errors.fullName && <p className="text-xs text-red-500 font-medium">{errors.fullName}</p>}
                      </div>

                      <div className="space-y-2">
                          <Label htmlFor="email" className="flex justify-between">
                            Email Address <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id="email" 
                            name="email" 
                            type="email"
                            placeholder="john@example.com" 
                            value={formData.email} 
                            onChange={handleInputChange}
                            className={`bg-background ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                          />
                          {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
                      </div>

                      <div className="space-y-2">
                          <Label htmlFor="phone" className="flex justify-between">
                            Phone Number <span className="text-red-500">*</span>
                          </Label>
                          <Input 
                            id="phone" 
                            name="phone" 
                            type="tel"
                            placeholder="+91 98765 43210" 
                            value={formData.phone} 
                            onChange={handleInputChange}
                            className={`bg-background ${errors.phone ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                          />
                           {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
                      </div>
                  
                      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-4 mt-6">
                        <div className="flex items-start gap-3">
                          <Shield className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-foreground mb-1">Razorpay Secure Payment</p>
                            <p className="text-xs text-muted-foreground">
                              You will be redirected to the secure Razorpay payment portal to complete this transaction.
                            </p>
                          </div>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={isProcessing}
                        className="w-full h-14 text-lg font-bold shadow-lg mt-6 bg-green-600 hover:bg-green-700 text-white transition-all transform active:scale-[0.98]"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Redirecting...
                          </>
                        ) : (
                          <>
                            Complete Payment <ExternalLink className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Institutional Benefits Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 border-t border-border pt-12"
          >
            <h2 className="text-2xl font-bold text-foreground mb-6">Institutional Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div 
                    key={index} 
                    className="bg-card p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="mb-4 inline-block p-3 rounded-lg bg-blue-50/50 dark:bg-blue-900/20 group-hover:bg-blue-100/50 dark:group-hover:bg-blue-900/40 transition-colors">
                      <Icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <p className="text-sm text-foreground/80 leading-relaxed font-medium">
                      {benefit.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default CheckoutPage;