// src/components/providers/DiscountProvider.tsx
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { GlobalDiscount, DiscountCalculation, DiscountType, DiscountMode } from '@/types/discount';
import { API_URL } from '@/var/api';

type DiscountContextType = {
 discount: GlobalDiscount | null;
 loading: boolean;
 calculateDiscount: (originalPrice: number) => DiscountCalculation;
 refetch: () => Promise<void>;
};

const DiscountContext = createContext<DiscountContextType | null>(null);

export function DiscountProvider({ children }: { children: React.ReactNode }) {
 const [discount, setDiscount] = useState<GlobalDiscount | null>(null);
 const [loading, setLoading] = useState(true);

 const fetchCurrentDiscount = async () => {
  try {
   setLoading(true);
   const response = await fetch(`${API_URL}/global-discont/current`);
   if (response.ok) {
    const text = await response.text();
    if (text) {
     try {
      const data = JSON.parse(text);
      setDiscount(data);
     } catch {
      // console.error('Error parsing JSON:', jsonError);
      setDiscount(null);
     }
    } else {
     // Пустой ответ означает отсутствие активной скидки
     setDiscount(null);
    }
   } else {
    setDiscount(null);
   }
  } catch {
   // console.error('Error fetching discount:', error);
   setDiscount(null);
  } finally {
   setLoading(false);
  }
 };

 useEffect(() => {
  fetchCurrentDiscount();
 }, []);

 const calculateDiscount = (originalPrice: number): DiscountCalculation => {
  if (!discount || !discount.isActive) {
   return {
    originalPrice,
    discountedPrice: originalPrice,
    discountAmount: 0,
    hasDiscount: false,
    showDiscount: false,
   };
  }

  const value = typeof discount.value === 'string' ? parseFloat(discount.value) : discount.value;
  let discountAmount = 0;

  if (discount.discountMode === DiscountMode.PERCENT) {
   discountAmount = (originalPrice * value) / 100;
  } else {
   discountAmount = Math.min(value, originalPrice);
  }

  const discountedPrice = Math.max(0, originalPrice - discountAmount);

  return {
   originalPrice,
   discountedPrice,
   discountAmount,
   hasDiscount: discountAmount > 0,
   showDiscount: discount.discont === DiscountType.DISCONT && discountAmount > 0,
  };
 };

 const value: DiscountContextType = {
  discount,
  loading,
  calculateDiscount,
  refetch: fetchCurrentDiscount,
 };

 return <DiscountContext.Provider value={value}>{children}</DiscountContext.Provider>;
}

export function useDiscount() {
 const context = useContext(DiscountContext);
 if (!context) {
  throw new Error('useDiscount must be used within a DiscountProvider');
 }
 return context;
}
