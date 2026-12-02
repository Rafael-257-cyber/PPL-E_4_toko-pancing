export function getItemPricing(item) {
  const originalPrice = Math.round(Number(item?.price) || 0);
  const quantity = Math.max(1, Number(item?.quantity) || 1);
  const activePromo = Array.isArray(item?.promos)
    ? item.promos.find((promo) => promo && promo.is_active !== false && promo.is_active !== 0)
    : null;

  const discountPercentage = activePromo ? parseFloat(activePromo.discount_percentage) || 0 : 0;

  let discountPerUnit = 0;
  if (discountPercentage > 0) {
    discountPerUnit = Math.round((originalPrice * discountPercentage) / 100);
  } else if (item?.finalPrice != null && Number(item.finalPrice) < originalPrice) {
    discountPerUnit = Math.max(0, originalPrice - Math.round(Number(item.finalPrice)));
  }

  const finalUnitPrice = Math.max(0, originalPrice - discountPerUnit);

  return {
    originalPrice,
    discountPercentage,
    discountPerUnit,
    finalUnitPrice,
    quantity,
    originalLineTotal: originalPrice * quantity,
    discountLineTotal: discountPerUnit * quantity,
    finalLineTotal: finalUnitPrice * quantity,
  };
}

export function calculateCartSummary(cartItems = []) {
  return cartItems.reduce(
    (acc, item) => {
      const pricing = getItemPricing(item);
      acc.originalSubtotal += pricing.originalLineTotal;
      acc.discountTotal += pricing.discountLineTotal;
      acc.subtotalAfterDiscount += pricing.finalLineTotal;
      return acc;
    },
    { originalSubtotal: 0, discountTotal: 0, subtotalAfterDiscount: 0 }
  );
}
