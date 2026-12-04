/**
 * Returns the logo to show for an agency. An agency's own logo file (the
 * `logo` field, served from /public/logos) wins; otherwise the logo is derived
 * from the website using Google's favicon service.
 */
export function getAgencyLogoUrl(agency: { website: string; logo?: string }): string {
  if (agency.logo) return agency.logo;
  try {
    const hostname = new URL(agency.website).hostname.replace(/^www\./, '');
    return `https://www.google.com/s2/favicons?domain=${hostname}&sz=128`;
  } catch {
    return '';
  }
}
