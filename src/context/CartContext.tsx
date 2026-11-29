import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { brandConfig, type DeliveryZoneId } from '../data/brandConfig';
import { products, type Product } from '../data/products';

export interface CartItem {
  key: string;
  id: string;
  slug: string;
  name: string;
  collectionName: string;
  priceTZS: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

type DeliveryZone = (typeof brandConfig.deliveryZones)[number];

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addItem: (product: Product, size: string, color: string, quantity?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotalTZS: number;
  deliveryZoneId: DeliveryZoneId;
  setDeliveryZoneId: (zoneId: DeliveryZoneId) => void;
  deliveryZone: DeliveryZone;
  deliveryFeeTZS: number;
  totalWithDeliveryTZS: number;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'palowi_bag_v1';
const ZONE_STORAGE_KEY = 'palowi_delivery_zone_v1';

function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  const hydrated: CartItem[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const candidate = entry as Record<string, unknown>;
    if (typeof candidate.id !== 'string') continue;

    const catalogueProduct = products.find((p) => p.id === candidate.id && p.inStock);
    if (!catalogueProduct) continue;

    const size =
      typeof candidate.size === 'string' && catalogueProduct.sizes.includes(candidate.size)
        ? candidate.size
        : catalogueProduct.sizes[0];

    const validColors = catalogueProduct.colors.map((c) => c.name);
    const color =
      typeof candidate.color === 'string' && validColors.includes(candidate.color)
        ? candidate.color
        : validColors[0];

    const rawQty = Number(candidate.quantity);
    const quantity = Number.isInteger(rawQty) ? Math.min(Math.max(rawQty, 1), 99) : 1;
    const key = `${catalogueProduct.id}__${size}__${color}`;

    if (hydrated.some((existing) => existing.key === key)) continue;

    hydrated.push({
      key,
      id: catalogueProduct.id,
      slug: catalogueProduct.slug,
      name: catalogueProduct.name,
      collectionName: catalogueProduct.collectionName,
      priceTZS: catalogueProduct.priceTZS,
      image: catalogueProduct.images[0] || '',
      size,
      color,
      quantity,
    });
  }

  return hydrated;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      return sanitizeStoredCart(JSON.parse(saved));
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  const [deliveryZoneId, setDeliveryZoneId] = useState<DeliveryZoneId>(() => {
    try {
      const savedZone = localStorage.getItem(ZONE_STORAGE_KEY);
      if (savedZone === 'dar' || savedZone === 'outside-dar') {
        return savedZone;
      }
    } catch {
      // Ignore storage read errors
    }
    return 'dar';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(ZONE_STORAGE_KEY, deliveryZoneId);
    } catch {
      // Ignore storage quota errors
    }
  }, [deliveryZoneId]);

  const addItem = (product: Product, size: string, color: string, quantity = 1) => {
    const key = `${product.id}__${size}__${color}`;
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === key);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          slug: product.slug,
          name: product.name,
          collectionName: product.collectionName,
          priceTZS: product.priceTZS,
          image: product.images[0] || '',
          size,
          color,
          quantity,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setItems([]);

  const deliveryZone = useMemo(
    () =>
      brandConfig.deliveryZones.find((z) => z.id === deliveryZoneId) ||
      brandConfig.deliveryZones[0],
    [deliveryZoneId]
  );

  const summary = useMemo(() => {
    const count = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce(
      (acc, item) => acc + item.priceTZS * item.quantity,
      0
    );
    const deliveryFee = items.length > 0 ? deliveryZone.feeTZS : 0;
    return {
      count,
      subtotal,
      deliveryFee,
      totalWithDelivery: subtotal + deliveryFee,
    };
  }, [items, deliveryZone]);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        setIsCartOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        itemCount: summary.count,
        subtotalTZS: summary.subtotal,
        deliveryZoneId,
        setDeliveryZoneId,
        deliveryZone,
        deliveryFeeTZS: summary.deliveryFee,
        totalWithDeliveryTZS: summary.totalWithDelivery,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
