import { siteConfig } from "@/content/site";

export function getAppointmentMailto(): string {
  const subject = encodeURIComponent(siteConfig.appointmentSubject);
  const body = encodeURIComponent(siteConfig.appointmentBody);
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}
