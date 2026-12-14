export interface ContactFormValues {
  inquiryType: string;
  fullName: string;
  phoneNumber: string;
  workEmail: string;
  organization: string;
  message: string;
  ndaConsent: boolean;
}

export const INQUIRY_OPTIONS = [
  { value: 'mulyankan-pilot', label: 'Mulyankan AI · Institutional Examination Pilot' },
  { value: 'mira-pilot', label: 'MIRA Workstation · Offline Research Deployment' },
  { value: 'mobile_app', label: 'Mobile App Development · Android / iOS / Flutter' },
  { value: 'web_dev', label: 'Web Development · Portals & APIs' },
  { value: 'uiux_design', label: 'UI/UX Design · Product & Design Systems' },
  { value: 'custom_software', label: 'Software & IT Solutions · Custom Architecture' },
  { value: 'edtech', label: 'EdTech Solutions · Learning & Assessment Platforms' },
  { value: 'robotics', label: 'Hardware & Robotics · Embedded & Kinematics' },
  { value: 'applied_ai', label: 'Applied AI · Private Systems' },
  { value: 'careers', label: 'Careers · Engineering Groups' },
  { value: 'general', label: 'General Company Inquiry' }
] as const;

export function resolveInitialSubject(search: string): string {
  const params = new URLSearchParams(search);
  const productParam = params.get('product');
  const typeParam = params.get('type') || params.get('inquiryType');

  if (productParam === 'mira') return 'mira-pilot';
  if (productParam === 'mulyankan' || productParam === 'mulyankan-pilot') return 'mulyankan-pilot';
  if (typeParam && INQUIRY_OPTIONS.some((o) => o.value === typeParam)) return typeParam;
  return '';
}

export function validateInquiryForm(values: ContactFormValues): string | null {
  if (!values.inquiryType) return 'Please select a subject of inquiry.';
  if (!values.fullName.trim()) return 'Please provide your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.workEmail.trim())) {
    return 'Please provide a valid institutional or business email address.';
  }
  if (!values.organization.trim()) return 'Please specify your institution or company name.';
  if (values.message.trim().length < 10) {
    return 'Please include a brief summary of your project requirements (at least 10 characters).';
  }
  return null;
}
