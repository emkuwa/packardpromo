export const PACKAGING_MOQ = 5000;
export const PACKAGING_MOQ_LABEL = "5,000 pcs";
export const PACKAGING_MOQ_MESSAGE = "Packaging orders start at 5,000 pcs.";

export function isPackagingRequest(value: string) {
  return /\b(?:packaging|cartons?|box(?:es)?|mailers?|(?:shopping|paper|takeaway) bags?|food containers?|(?:bottle|jar|product) labels?|pouches|sleeves|visanduku|maboksi|boksi|vifungashio)\b/i.test(value);
}

export function packagingQuantity(value: string): number | undefined {
  const match = value.match(/\b([\d,]+(?:\.\d+)?)(k)?\s+(?:pcs\b|pieces\b|units\b|cartons?\b|box(?:es)?\b|packs?\b|labels?\b|bags?\b|pouches\b)/i)
    ?? value.match(/(?:^|\b(?:qty|quantity|need|order|for|want|packaging|cartons?|box(?:es)?|mailers?)\s*[:=]?\s*)([\d,]+(?:\.\d+)?)(k)?\b(?!\s*(?:x\b|cm\b|mm\b|inch\b|gsm\b))/i);
  if (!match) return undefined;
  const quantity = Number(match[1].replaceAll(",", "")) * (match[2] ? 1000 : 1);
  return Number.isSafeInteger(quantity) ? quantity : undefined;
}
