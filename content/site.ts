export const siteConfig = {
  brandName: "Recovery PT & Wellness",
  clinicianName: "Payal Patel, PT",
  clinicianTitle: "Physical Therapist",
  email: "recovery@recoveryptwellness.com",
  domain: "https://recoveryptwellness.com",
  primaryCTA: "Request an Appointment",
  appointmentSubject: "Appointment Request — Recovery PT & Wellness",
  appointmentBody: `Hello Recovery PT & Wellness,

I would like to request an appointment.

Name:
Preferred contact method:
Preferred day/time:
City:

Thank you.`,
} as const;

// TODO: Verify the fourth city before production deployment — Farmville vs Farmersville
export const serviceAreas = [
  "McKinney",
  "Princeton",
  "Allen",
  "Farmersville",
] as const;

export function getServiceAreaText(): string {
  const cities = serviceAreas.slice(0, -1).join(", ");
  return `Serving ${cities} and surrounding North Texas communities.`;
}

export function getServiceAreaListText(): string {
  const cities = serviceAreas.slice(0, -1).join(", ");
  return `${cities} and surrounding North Texas communities`;
}

export function getAppointmentMailto(): string {
  const subject = encodeURIComponent(siteConfig.appointmentSubject);
  const body = encodeURIComponent(siteConfig.appointmentBody);
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}
