/**
 * Current aeration booking status, shown on every town's aeration page.
 * Keep in step with app/services/aeration-overseeding/page.tsx.
 * Set to null to show no notice.
 */
export const AERATION_SEASON: { heading: string; body: string } | null = {
  heading: "Now Taking Spring 2027 Requests",
  body: "Spring is the next opportunity to aerate and overseed. Send your request now and we'll plan it with you for spring 2027.",
}
