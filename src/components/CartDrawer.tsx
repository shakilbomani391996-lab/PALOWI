import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { brandConfig } from '../data/brandConfig';
import { useCart } from '../context/CartContext';
import { buildWhatsAppOrderUrl, formatTZS } from '../utils/formatters';
import { EditorialImage } from './EditorialImage';

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
    subtotalTZS,
    deliveryZoneId,
    setDeliveryZoneId,
    deliveryZone,
    deliveryFeeTZS,
    totalWithDeliveryTZS,
  } = useCart();

  const [deliveryNote, setDeliveryNote] = useState('');

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const whatsappUrl = buildWhatsAppOrderUrl(items, deliveryNote, {
    label: deliveryZone.label,
    feeTZS: deliveryZone.feeTZS,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-white h-dvh flex flex-col border-l border-[#0a0a0a] z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e4e4e0]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4" />
            <h2 className="font-display text-lg font-semibold">Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 text-[#0a0a0a] hover:opacity-60 transition-opacity min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-[#525252]/40 mb-4 stroke-[1.25]" />
              <p className="font-display text-lg font-semibold">Your bag is empty</p>
              <p className="text-sm text-[#525252] mt-2 max-w-xs leading-relaxed">
                Explore the Script Collection — heavyweight Palowi® script tees and matching fleece shorts sets.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartOpen(false)}
                className="mt-6 bg-[#0a0a0a] text-white text-xs font-medium px-6 py-3 hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                Browse Catalogue
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#e4e4e0]">
              {items.map((item) => (
                <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="w-20 h-24 bg-[#f7f7f5] shrink-0 overflow-hidden border border-[#e4e4e0]"
                  >
                    <EditorialImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-display text-sm font-semibold leading-snug hover:underline truncate"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#525252] hover:text-[#0a0a0a] p-1 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#525252] mt-1">
                        {item.size} · {item.color}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#e4e4e0]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-2 hover:bg-[#f7f7f5] transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-2 hover:bg-[#f7f7f5] transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="font-mono text-xs font-medium tabular-nums">
                        {formatTZS(item.priceTZS * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* WhatsApp Order Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#0a0a0a]/15 bg-[#f7f7f5] px-6 py-5 space-y-4">
            <div>
              <span className="block text-xs font-medium text-[#525252] mb-2">
                Delivery Zone
              </span>
              <div
                className="grid grid-cols-2 gap-2"
                role="group"
                aria-label="Select delivery zone"
              >
                {brandConfig.deliveryZones.map((zone) => {
                  const isSelected = deliveryZoneId === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setDeliveryZoneId(zone.id)}
                      className={`text-left px-3 py-2.5 border transition-colors ${
                        isSelected
                          ? 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                          : 'bg-white text-[#0a0a0a] border-[#e4e4e0] hover:border-[#0a0a0a]'
                      }`}
                    >
                      <span className="block text-xs font-medium leading-tight">
                        {zone.shortLabel}
                      </span>
                      <span
                        className={`block font-mono text-[11px] tabular-nums mt-0.5 ${
                          isSelected ? 'text-neutral-300' : 'text-[#525252]'
                        }`}
                      >
                        {formatTZS(zone.feeTZS)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="bag-delivery-note"
                className="block text-xs font-medium text-[#525252] mb-1.5"
              >
                Delivery Area / Note (Optional)
              </label>
              <input
                id="bag-delivery-note"
                type="text"
                maxLength={200}
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                placeholder={
                  deliveryZoneId === 'dar'
                    ? 'e.g. Mikocheni, Sinza, Masaki, Kariakoo'
                    : 'e.g. Arusha, Mwanza, Dodoma, Zanzibar'
                }
                className="w-full bg-white border border-[#e4e4e0] px-3 py-2.5 text-xs focus:outline-none focus:border-[#0a0a0a]"
              />
            </div>

            <div className="space-y-1.5 pt-1 border-t border-[#e4e4e0]">
              <div className="flex items-center justify-between text-xs text-[#525252]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatTZS(subtotalTZS)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#525252]">
                <span>Delivery ({deliveryZone.shortLabel})</span>
                <span className="font-mono tabular-nums">{formatTZS(deliveryFeeTZS)}</span>
              </div>
              <div className="flex items-center justify-between pt-1.5 border-t border-[#e4e4e0]">
                <span className="text-xs font-semibold text-[#0a0a0a]">Estimated Total</span>
                <span className="font-mono text-base font-semibold tabular-nums">
                  {formatTZS(totalWithDeliveryTZS)}
                </span>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 bg-[#0a0a0a] text-white text-xs font-medium py-3.5 px-5 hover:bg-neutral-800 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </a>

            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] text-[#525252] leading-relaxed">
                Orders are confirmed directly with our studio on WhatsApp. No online payment.
              </p>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-[#525252] underline hover:text-[#0a0a0a] shrink-0"
              >
                Clear Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
