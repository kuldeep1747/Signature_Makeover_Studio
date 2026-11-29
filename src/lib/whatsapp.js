import siteConfig from '@/config/siteConfig';
export const waLink = (msg) => `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(msg)}`;
export const bookLink = (service) => waLink(`Hello ${siteConfig.name}, I would like to book ${service || 'an appointment'}. Please share availability.`);
