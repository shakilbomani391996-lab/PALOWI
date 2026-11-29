import { brandConfig } from '../data/brandConfig';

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
  return `TZS ${new Intl.NumberFormat('en-US').format(amount)}`;
}

export function buildWhatsAppOrderUrl(
  items: OrderLineItem[],
  deliveryNote = '',
  deliveryOption?: DeliveryOption
): string {
  const lines: string[] = [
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
      `${index + 1}. ${item.name} — Size: ${item.size} | Colour: ${item.color} | Qty: ${item.quantity} (${formatTZS(lineTotal)})`
    );
  });

  const deliveryFee = deliveryOption ? deliveryOption.feeTZS : 0;
  const total = subtotal + deliveryFee;

  lines.push('');
  lines.push(`*Subtotal:* ${formatTZS(subtotal)}`);

  if (deliveryOption) {
    lines.push(
      `*Delivery (${deliveryOption.label}):* ${formatTZS(deliveryOption.feeTZS)}`
    );
  }

  lines.push(`*Estimated Total:* ${formatTZS(total)}`);

  if (deliveryNote.trim()) {
    lines.push(`*Delivery / Location Note:* ${deliveryNote.trim()}`);
  }

  lines.push('');
  lines.push('Please confirm availability and delivery arrangements. JIVIKE UPALOWI.');

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${brandConfig.contact.whatsappNumber}?text=${encodedText}`;
}

export function buildSingleItemWhatsAppUrl(
  product: { name: string; priceTZS: number },
  size: string,
  color: string,
  quantity = 1,
  deliveryOption?: DeliveryOption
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
    deliveryOption
  );
}
