/**
 * Format price to Indian Rupee
 */
export function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Generate WhatsApp URL with prefilled message
 */
export function getWhatsAppUrl(number, productName = '', options = {}) {
  const cleanNumber = String(number || '').replace(/\D/g, '');
  const { quantity, unit, price, specs, color, customNote } = options;

  let message;
  if (productName && quantity) {
    const cleanUnit = unit ? unit.replace(/^per\s+/i, '').trim() : '';
    const qtyDisplay = cleanUnit ? `${quantity} (${cleanUnit})` : `${quantity}`;
    const lines = [
      `Hi J.D.Grace Agency, I would like to enquire about the following product:`,
      ``,
      `*Product:* ${productName}`,
      `*Required Quantity:* ${qtyDisplay}`,
    ];
    if (price) {
      lines.push(`*Listed Price:* ${price}${unit ? ` / ${unit}` : ''}`);
    }
    if (color) {
      lines.push(`*Preferred Color:* ${color}`);
    }
    if (specs) {
      lines.push(`*Specs:* ${specs}`);
    }
    if (customNote && customNote.trim()) {
      lines.push(``, `*Message:* ${customNote.trim()}`);
    } else {
      lines.push(``, `Please share availability, best pricing, and delivery details.`);
    }
    message = lines.join('\n');
  } else if (productName) {
    message = `Hi, I'm interested in "${productName}" from your catalog. Please share details about availability, pricing, and delivery.`;
  } else {
    message = `Hi, I'm interested in your pipe & fittings products. Please share your catalog and pricing.`;
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Get mailto URL
 */
export function getMailtoUrl(email, productName = '') {
  const subject = productName
    ? `Enquiry about ${productName}`
    : 'Product Enquiry — J.D.Grace Agency';
  const body = productName
    ? `Hi,\n\nI would like to enquire about "${productName}" from your product catalog.\n\nPlease share availability, pricing, and delivery details.\n\nThank you.`
    : `Hi,\n\nI would like to enquire about your pipe and fittings products.\n\nPlease share your catalog, pricing, and delivery details.\n\nThank you.`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Get Gmail compose URL (desktop)
 */
export function getGmailComposeUrl(email, productName = '') {
  const subject = productName
    ? `Enquiry about ${productName}`
    : 'Product Enquiry — J.D.Grace Agency';
  const body = productName
    ? `Hi,\n\nI would like to enquire about "${productName}" from your product catalog.\n\nPlease share availability, pricing, and delivery details.\n\nThank you.`
    : `Hi,\n\nI would like to enquire about your pipe and fittings products.\n\nPlease share your catalog, pricing, and delivery details.\n\nThank you.`;
  return `https://mail.google.com/mail/?view=cm&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Truncate text
 */
export function truncate(str, len = 100) {
  if (!str || str.length <= len) return str;
  return str.slice(0, len).trim() + '…';
}

/**
 * Generate product JSON-LD structured data
 */
export function getProductJsonLd(product, siteUrl = '') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images?.[0],
    category: product.category,
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'INR',
      availability: product.stockStatus === 'in_stock'
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      unitText: product.priceUnit,
    },
  };
}

/**
 * cn - class name joiner (like clsx)
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

