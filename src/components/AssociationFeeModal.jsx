import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, ArrowRight, CreditCard, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { useNavigate } from 'react-router-dom';
import { ASSOCIATION_FEE_PRODUCT } from '@/config/associationFee';

const AssociationFeeModal = ({ isOpen, onClose }) => {
  const { clearCart, addToCart } = useCart();
  const navigate = useNavigate();

  const handleProceed = async () => {
    try {
      clearCart();

      const productVariant = ASSOCIATION_FEE_PRODUCT.variants.INR;
      
      const productToAdd = {
        id: ASSOCIATION_FEE_PRODUCT.id,
        title: ASSOCIATION_FEE_PRODUCT.title,
        image: ASSOCIATION_FEE_PRODUCT.image,
        variants: [productVariant] 
      };

      await addToCart(productToAdd, productVariant, 1, productVariant.inventory_quantity);
      
      onClose();
      navigate('/checkout');
    } catch (error) {
      console.error("Error proceeding to payment:", error);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-card border border-border rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-6 text-white relative">
               <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors bg-black/10 hover:bg-black/20 rounded-full p-1"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-3 mb-1">
                <CreditCard className="h-8 w-8 text-white" />
                <h2 className="text-2xl font-bold">Institutional Membership: Secure Your Professional Standing</h2>
              </div>
              <p className="text-white/90 text-sm pl-1">Proceed with your secure payment via Razorpay</p>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6 bg-background">
              <div className="text-center bg-secondary/20 p-4 rounded-lg border border-border">
                <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold mb-1">Amount Payable</p>
                <p className="text-3xl font-bold text-primary">₹ 10,000</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 dark:bg-green-900/30 p-1.5 rounded-full mt-0.5 flex-shrink-0">
                    <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    The Association Fee grants you access to exclusive member benefits and registration privileges.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-1.5 rounded-full mt-0.5 flex-shrink-0">
                    <Check className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Payment is required to complete your association membership and unlock full platform access.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 dark:bg-amber-900/30 p-1.5 rounded-full mt-0.5 flex-shrink-0">
                    <Shield className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Your payment is secure and processed through Razorpay's trusted payment gateway.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Button 
                  onClick={handleProceed}
                  size="lg"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold h-12 text-lg shadow-lg hover:shadow-xl transition-all"
                >
                  Proceed to Payment <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-center text-xs text-muted-foreground mt-3">
                  By proceeding, you agree to our Terms and Conditions.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AssociationFeeModal;