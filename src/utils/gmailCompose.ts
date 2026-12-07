export type PropertyType = 'Residential' | 'Commercial';
export type PreferredContact = 'Phone' | 'Email' | 'Either';

export interface EstimateFormValues {
  fullName: string;
  email: string;
  phone: string;
  propertyType: PropertyType | '';
  serviceType: string;
  preferredContact: PreferredContact | '';
  preferredTime: string;
  serviceAddress: string;
  message: string;
  companyWebsite?: string;
}

export type EstimateFieldName = keyof Omit<EstimateFormValues, 'companyWebsite'>;
export type ValidationErrors = Partial<Record<EstimateFieldName, string>>;

export const SERVICE_TYPE_OPTIONS: readonly string[] = [
  'Furnace Installation / Replacement',
  'Furnace Repair / Heating Diagnostics',
  'Air Conditioning Installation / Replacement',
  'AC Repair / Cooling Diagnostics',
  'Preventive Maintenance & Tune-Up',
  'Commercial HVAC Service',
  'Boiler or Heat Pump Service',
  'Ductwork, Ventilation, Thermostat, or Indoor Air Quality',
  'Other Heating or Cooling Inquiry',
] as const;

export const MAX_GMAIL_URL_LENGTH = 1900;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function validateEstimateForm(values: EstimateFormValues): {
  valid: boolean;
  isBotTrap: boolean;
  errors: ValidationErrors;
} {
  if ((values.companyWebsite ?? '').trim().length > 0) {
    return { valid: false, isBotTrap: true, errors: {} };
  }

  const errors: ValidationErrors = {};

  const fullName = values.fullName.trim();
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name must be 100 characters or fewer.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  const phoneDigits = normalizePhoneDigits(values.phone);
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (values.propertyType !== 'Residential' && values.propertyType !== 'Commercial') {
    errors.propertyType = 'Please select Residential or Commercial property.';
  }

  if (!values.serviceType.trim()) {
    errors.serviceType = 'Please choose the service you are requesting.';
  }

  if (
    values.preferredContact !== 'Phone' &&
    values.preferredContact !== 'Email' &&
    values.preferredContact !== 'Either'
  ) {
    errors.preferredContact = 'Please select your preferred contact method.';
  }

  if (values.preferredTime.trim().length > 100) {
    errors.preferredTime = 'Preferred date/time must be 100 characters or fewer.';
  }

  if (values.serviceAddress.trim().length > 160) {
    errors.serviceAddress = 'Service address must be 160 characters or fewer.';
  }

  const message = values.message.trim();
  if (message.length < 10) {
    errors.message = 'Please include a short description of your request (at least 10 characters).';
  } else if (message.length > 800) {
    errors.message = 'Please keep your message under 800 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isBotTrap: false,
    errors,
  };
}

export function buildEstimateEmailContent(values: EstimateFormValues): {
  subject: string;
  body: string;
} {
  const fullName = values.fullName.trim();
  const propertyType = values.propertyType || 'Residential';
  const serviceType = values.serviceType.trim();

  const subject = `Estimate Request: ${serviceType} (${propertyType}) - ${fullName}`;

  const lines: string[] = [
    'Hello Triangle Heating & Cooling,',
    '',
    'I would like to request an estimate with the following details:',
    '',
    `Full Name: ${fullName}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Property Type: ${propertyType}`,
    `Service Requested: ${serviceType}`,
    `Preferred Contact Method: ${values.preferredContact || 'Either'}`,
  ];

  if (values.preferredTime.trim()) {
    lines.push(`Preferred Date/Time: ${values.preferredTime.trim()}`);
  }

  if (values.serviceAddress.trim()) {
    lines.push(`Service Address: ${values.serviceAddress.trim()}`);
  }

  lines.push('', 'Details:', values.message.trim(), '', 'Sent via Triangle Heating & Cooling estimate request form.');

  return {
    subject,
    body: lines.join('\n'),
  };
}

export function buildGmailComposeUrl(params: {
  recipient: string;
  subject: string;
  body: string;
  maxLength?: number;
}): { url: string; truncated: boolean } {
  const maxLength = params.maxLength ?? MAX_GMAIL_URL_LENGTH;
  const basePrefix = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    params.recipient,
  )}&su=${encodeURIComponent(params.subject)}&body=`;

  const fullUrl = `${basePrefix}${encodeURIComponent(params.body)}`;
  if (fullUrl.length <= maxLength) {
    return { url: fullUrl, truncated: false };
  }

  const notice = '\n\n[Message shortened for URL length. Please paste full details if needed.]';
  const encodedNotice = encodeURIComponent(notice);
  const availableForBody = Math.max(40, maxLength - basePrefix.length - encodedNotice.length);

  // Trim raw body conservatively until encoded length fits safely under maxLength
  let cutLength = params.body.length;
  while (cutLength > 20) {
    cutLength = Math.floor(cutLength * 0.8);
    const candidate = `${basePrefix}${encodeURIComponent(params.body.slice(0, cutLength))}${encodedNotice}`;
    if (candidate.length <= maxLength || availableForBody <= 40) {
      return { url: candidate, truncated: true };
    }
  }

  return {
    url: `${basePrefix}${encodeURIComponent(params.body.slice(0, 20))}${encodedNotice}`,
    truncated: true,
  };
}

export function buildMailtoUrl(params: {
  recipient: string;
  subject: string;
  body: string;
}): string {
  return `mailto:${encodeURIComponent(params.recipient)}?subject=${encodeURIComponent(
    params.subject,
  )}&body=${encodeURIComponent(params.body)}`;
}

export function createSubmissionFingerprint(values: EstimateFormValues): string {
  return [
    values.fullName.trim().toLowerCase(),
    values.email.trim().toLowerCase(),
    normalizePhoneDigits(values.phone),
    values.propertyType,
    values.serviceType.trim().toLowerCase(),
    values.message.trim().toLowerCase(),
  ].join('|');
}
