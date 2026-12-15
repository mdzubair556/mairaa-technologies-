export function buildWhatsAppUrl(
  phoneDigits: string,
  customMessage?: string
): string {
  const cleaned = (phoneDigits || "919000000000").replace(/\D/g, "") || "919000000000";
  const message =
    customMessage ||
    "Hello Mairaa Technologies, I would like to discuss a digital solution / project enquiry with your team.";
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

export function formatDate(dateString: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(dateString));
  } catch {
    return dateString;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
