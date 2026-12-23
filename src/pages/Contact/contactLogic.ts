export interface ContactFormValues {
  inquiryType: string;
  fullName: string;
  phoneNumber: string;
  workEmail: string;
  organization: string;
  message: string;
  captchaAnswer: string;
  companyWebsite: string;
}

export const INQUIRY_OPTIONS = [
  { value: 'mulyankan-pilot', label: 'Mulyankan AI · Institutional Examination Pilot' },
  { value: 'examveriq-pilot', label: 'Examveriq · Unified AI Assessment Platform' },
  { value: 'mira-pilot', label: 'MIRA Workstation · Offline Research Deployment' },
  { value: 'ecommerce', label: 'E-commerce Solution · B2B & B2C Commerce' },
  { value: 'lms', label: 'Learning Management System · Education & Training' },
  { value: 'pos', label: 'Point of Sale · Retail & Billing' },
  { value: 'mobile_app', label: 'Mobile App Development · Android / iOS / Flutter' },
  { value: 'web_dev', label: 'Web Development · Portals & APIs' },
  { value: 'uiux_design', label: 'UI/UX Design · Product & Design Systems' },
  { value: 'custom_software', label: 'Software & IT Solutions · Custom Architecture' },
  { value: 'edtech', label: 'EdTech Solutions · Learning & Assessment Platforms' },
  { value: 'applied_ai', label: 'Applied AI · LLMs & Private Systems' },
  { value: 'careers', label: 'Careers · Engineering Groups' },
  { value: 'general', label: 'General Company Inquiry' }
] as const;

export function resolveInitialSubject(search: string): string {
  const params = new URLSearchParams(search);
  const productParam = params.get('product');
  const typeParam = params.get('type') || params.get('inquiryType');

  if (productParam === 'mira') return 'mira-pilot';
  if (productParam === 'examveriq' || productParam === 'examveriq-pilot') return 'examveriq-pilot';
  if (productParam === 'mulyankan' || productParam === 'mulyankan-pilot') return 'mulyankan-pilot';
  if (typeParam && INQUIRY_OPTIONS.some((o) => o.value === typeParam)) return typeParam;
  return '';
}

export function validateInquiryForm(values: ContactFormValues): string | null {
  if (!values.inquiryType) return 'Please select a subject of inquiry.';
  if (values.fullName.trim().length < 2) return 'Please provide your full name.';
  if (values.phoneNumber.trim() && !/^[0-9+\-\s()]{5,30}$/.test(values.phoneNumber.trim())) {
    return 'Please provide a valid phone number.';
  }
  if (!/^[^\s@<>(),;:\\"[\]]+@[^\s@<>(),;:\\"[\]]+\.[A-Za-z]{2,}$/.test(values.workEmail.trim())) {
    return 'Please provide a valid institutional or business email address.';
  }
  if (values.organization.trim().length < 2) return 'Please specify your institution or company name.';
  if (values.message.trim().length < 10) {
    return 'Please include a brief summary of your project requirements (at least 10 characters).';
  }
  if (values.captchaAnswer.trim().replace(/[^A-Za-z0-9]/g, '').length !== 6) {
    return 'Please enter the 6-character security verification code.';
  }
  return null;
}
