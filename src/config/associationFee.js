export const ASSOCIATION_FEE_PRODUCT = {
  id: "association-fee",
  title: "Association Fee",
  description: "Annual Association Fee for Edulease EdTech membership.",
  image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000",
  variants: {
    INR: {
      id: "association-fee-inr",
      title: "Annual Fee",
      price_in_cents: 1000000, // 10,000 INR
      currency: "INR",
      manage_inventory: false,
      inventory_quantity: 9999
    }
  }
};

export const formatPrice = (priceInCents, currencyInfo) => {
  if (!currencyInfo) {
    return `₹${(priceInCents / 100).toFixed(2)}`;
  }

  const amount = priceInCents / 100;
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyInfo.code || 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return formatter.format(amount);
};