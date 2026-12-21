export const site = {
  name: "SMB Traders",
  founded: 2007,
  principle: "Earn trust with business",
  address: "Office # 212, Industrial Town Plaza, Opp. SM Science College, Karachi",
  mapUrl: "https://maps.app.goo.gl/BWfN4W4Tibtcjdex6",
  phone: "021-32464439",
  phoneHref: "tel:+922132464439",
  whatsapp: "+92 323 823 6892",
  whatsappNumber: "923238236892",
  email: "info@smbtraders.com.pk",
  provinces: ["Sindh", "Punjab", "Balochistan", "Khyber Pakhtunkhwa"],
  url: "https://smbtraders.com.pk",
};

export const nav = [
  { href: "/catalogue", label: "Catalogue", code: "01" },
  { href: "/why-general-order", label: "Why General Order", code: "02" },
  { href: "/pricing-and-trust", label: "Pricing & Trust", code: "03" },
  { href: "/about", label: "Legacy", code: "04" },
  { href: "/blog", label: "Journal", code: "05" },
  { href: "/contact", label: "Contact", code: "06" },
];

export const clients = [
  { name: "Adamjee Textile Mills", logo: "/clients/adamjee.png" },
  { name: "Agha Steel Industries", logo: "/clients/ASILLogo_Small.png" },
  { name: "Al-Jamea-tus-Saifiyah", logo: "/clients/jamea.png" },
  { name: "Pearl Continental Hotels", logo: "/clients/logo-pc.png" },
  { name: "Marriott", logo: "/clients/marriot.png" },
  { name: "Pakistan Cables", logo: "/clients/pc-1.png" },
  { name: "Pakistan International Airlines", logo: "/clients/pia.png" },
  { name: "Pakistan State Oil", logo: "/clients/pso.png" },
];

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
