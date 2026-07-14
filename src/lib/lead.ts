import { z } from "zod";
import type { HomeValueSubmission } from "@/lib/types";

export const homeValueSchema = z.object({
  address: z.string().min(4).max(200),
  name: z.string().min(2).max(120),
  phone: z.string().min(7).max(40),
  email: z.string().email().max(160),
  propertyType: z.enum(["Detached", "Semi-Detached", "Townhouse", "Condo", "Other"]),
  sqftTier: z.enum(["<1000", "1000-1500", "1500-2000", "2000-3000", "3000+"]),
  bedrooms: z.enum(["1", "2", "3", "4", "5+"]),
  timeline: z.enum(["ASAP", "1-3 months", "3-6 months", "6-12 months", "Just curious"]),
  notes: z.string().max(1200).optional(),
  caslConsent: z.literal(true),
  website: z.string().optional(),
});

export function buildHomeValueEmail(payload: HomeValueSubmission) {
  const subject = `New home valuation request — ${payload.address}`;
  const body = [
    "New home valuation request",
    "",
    `Address: ${payload.address}`,
    "",
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    "",
    `Property type: ${payload.propertyType}`,
    `Approx. sqft: ${payload.sqftTier}`,
    `Bedrooms: ${payload.bedrooms}`,
    `Timeline: ${payload.timeline}`,
    "",
    "Notes:",
    payload.notes || "(none)",
    "",
    `CASL consent: ${payload.caslConsent ? "yes" : "no"}`,
  ].join("\n");

  return { subject, body };
}

export function buildMailto(payload: HomeValueSubmission, recipient: string) {
  const { subject, body } = buildHomeValueEmail(payload);
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
