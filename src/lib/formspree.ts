// Formspree handles the "Talk to us" enquiry form — submissions land in your
// inbox with no backend. Set NEXT_PUBLIC_FORMSPREE_ID to your form id
// (the part after formspree.io/f/ in your endpoint).
export function formspreeEndpoint(): string | null {
  const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  return id ? `https://formspree.io/f/${id}` : null;
}
