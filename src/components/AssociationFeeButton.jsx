import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { ASSOCIATION_FEE_PRODUCT } from '@/config/associationFee';
import { Button } from '@/components/ui/button';
import { CreditCard, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';

const AssociationFeeButton = ({ className, variant = "default" }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLoading(true);

    try {
        const productVariant = ASSOCIATION_FEE_PRODUCT.variants.INR;
        
        const productToAdd = {
            id: ASSOCIATION_FEE_PRODUCT.id,
            title: ASSOCIATION_FEE_PRODUCT.title,
            image: ASSOCIATION_FEE_PRODUCT.image,
            variants: [productVariant] 
        };

        await addToCart(productToAdd, productVariant, 1, productVariant.inventory_quantity);
        
        toast({
            title: "Added to Cart",
            description: `Association Fee added to your cart.`,
        });
        
        navigate('/checkout');
    } catch (error) {
        console.error("Failed to add association fee:", error);
        toast({
            title: "Error",
            description: "Could not add fee to cart. Please try again.",
            variant: "destructive"
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Button
          onClick={handleClick}
          disabled={isLoading}
          className={`bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg text-lg h-12 px-8 transition-colors ${className}`}
          size="lg"
        >
          {isLoading ? (
             <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : (
             <CreditCard className="mr-2 h-5 w-5" />
          )}
          Pay Association Fee
        </Button>
    </motion.div>
  );
};

export default AssociationFeeButton;