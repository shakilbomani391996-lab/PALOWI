import { brandConfig } from '../data/brandConfig';
import type { Language } from '../context/LanguageContext';

export interface OrderLineItem {
  name: string;
  size: string;
  color: string;
  quantity: number;
  priceTZS: number;
}

export interface DeliveryOption {
  label: string;
  feeTZS: number;
}

export function formatTZS(amount: number): string {
  return `TSh ${new Intl.NumberFormat('en-US').format(amount)}`;
}

export function buildWhatsAppOrderUrl(
  items: OrderLineItem[],
  deliveryNote = '',
  deliveryOption?: DeliveryOption,
  language: Language = 'en'
): string {
  const isSw = language === 'sw';
  const lines: string[] = isSw
    ? [
        `*ODA MPYA — STUDIO YA ${brandConfig.name}*`,
        `(${brandConfig.sloganPrimary})`,
        '',
        '*Bidhaa Zilizochaguliwa:*',
      ]
    : [
        `*NEW ORDER — ${brandConfig.name} STUDIO*`,
        `(${brandConfig.sloganPrimary})`,
        '',
        '*Order Items:*',
      ];

  let subtotal = 0;

  items.forEach((item, index) => {
    const lineTotal = item.priceTZS * item.quantity;
    subtotal += lineTotal;
    lines.push(
      isSw
        ? `${index + 1}. ${item.name} — Saizi: ${item.size} | Rangi: ${item.color} | Idadi: ${item.quantity} (${formatTZS(lineTotal)})`
        : `${index + 1}. ${item.name} — Size: ${item.size} | Colour: ${item.color} | Qty: ${item.quantity} (${formatTZS(lineTotal)})`
    );
  });

  const deliveryFee = deliveryOption ? deliveryOption.feeTZS : 0;
  const total = subtotal + deliveryFee;

  lines.push('');
  lines.push(isSw ? `*Jumla Ndogo:* ${formatTZS(subtotal)}` : `*Subtotal:* ${formatTZS(subtotal)}`);

  if (deliveryOption) {
    lines.push(
      isSw
        ? `*Usafirishaji (${deliveryOption.label}):* ${formatTZS(deliveryOption.feeTZS)}`
        : `*Delivery (${deliveryOption.label}):* ${formatTZS(deliveryOption.feeTZS)}`
    );
  }

  lines.push(
    isSw ? `*Makadirio ya Jumla:* ${formatTZS(total)}` : `*Estimated Total:* ${formatTZS(total)}`
  );

  if (deliveryNote.trim()) {
    lines.push(
      isSw
        ? `*Eneo / Maelezo ya Uwasilishaji:* ${deliveryNote.trim()}`
        : `*Delivery / Location Note:* ${deliveryNote.trim()}`
    );
  }

  lines.push('');
  lines.push(
    isSw
      ? 'Tafadhali thibitisha upatikanaji na utaratibu wa usafirishaji. JIVIKE UPALOWI.'
      : 'Please confirm availability and delivery arrangements. JIVIKE UPALOWI.'
  );

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodedText}`;
}

export function buildSingleItemWhatsAppUrl(
  product: { name: string; priceTZS: number },
  size: string,
  color: string,
  quantity = 1,
  deliveryOption?: DeliveryOption,
  language: Language = 'en'
): string {
  return buildWhatsAppOrderUrl(
    [
      {
        name: product.name,
        size,
        color,
        quantity,
        priceTZS: product.priceTZS,
      },
    ],
    '',
    deliveryOption,
    language
  );
}
