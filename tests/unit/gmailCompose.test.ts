import { describe, expect, it } from 'vitest';
import {
  buildEstimateEmailContent,
  buildGmailComposeUrl,
  buildMailtoUrl,
  createSubmissionFingerprint,
  validateEstimateForm,
  type EstimateFormValues,
} from '../../src/utils/gmailCompose';

const VALID_VALUES: EstimateFormValues = {
  fullName: 'Jordan Smith',
  email: 'jordan@example.com',
  phone: '(414) 555-0199',
  propertyType: 'Residential',
  serviceType: 'Furnace Repair / Heating Diagnostics',
  preferredContact: 'Phone',
  preferredTime: '',
  serviceAddress: '',
  message: 'Furnace blower turns on but blows cool air after 2 minutes.',
  companyWebsite: '',
};

describe('validateEstimateForm', () => {
  it('accepts valid values with blank optional fields', () => {
    const result = validateEstimateForm(VALID_VALUES);
    expect(result.valid).toBe(true);
    expect(result.isBotTrap).toBe(false);
    expect(result.errors).toEqual({});
  });

  it('flags missing or malformed required fields', () => {
    const result = validateEstimateForm({
      ...VALID_VALUES,
      fullName: 'A',
      email: 'not-an-email',
      phone: '123',
      serviceType: '',
      message: 'short',
    });

    expect(result.valid).toBe(false);
    expect(result.errors.fullName).toBeTruthy();
    expect(result.errors.email).toBeTruthy();
    expect(result.errors.phone).toBeTruthy();
    expect(result.errors.serviceType).toBeTruthy();
    expect(result.errors.message).toBeTruthy();
  });

  it('detects honeypot bot trap cleanly', () => {
    const result = validateEstimateForm({
      ...VALID_VALUES,
      companyWebsite: 'https://spam.example.com',
    });
    expect(result.valid).toBe(false);
    expect(result.isBotTrap).toBe(true);
  });
});

describe('Gmail compose & mailto URL builders', () => {
  it('omits blank optional fields from email body and includes provided ones', () => {
    const blankOptional = buildEstimateEmailContent(VALID_VALUES);
    expect(blankOptional.subject).toBe(
      'Estimate Request: Furnace Repair / Heating Diagnostics (Residential) - Jordan Smith',
    );
    expect(blankOptional.body).not.toContain('Preferred Date/Time:');
    expect(blankOptional.body).not.toContain('Service Address:');

    const withOptional = buildEstimateEmailContent({
      ...VALID_VALUES,
      preferredTime: 'Tuesday afternoon',
      serviceAddress: '1234 S Kinnickinnic Ave, Milwaukee, WI',
    });
    expect(withOptional.body).toContain('Preferred Date/Time: Tuesday afternoon');
    expect(withOptional.body).toContain('Service Address: 1234 S Kinnickinnic Ave, Milwaukee, WI');
  });

  it('safely URL-encodes special characters and newlines for Gmail compose', () => {
    const { url, truncated } = buildGmailComposeUrl({
      recipient: 'estimates@example.com',
      subject: 'AC & Heat? #1 Estimate + Quote',
      body: 'Line 1 & 2\nLine 3 = 100% #urgent',
    });

    expect(truncated).toBe(false);
    expect(url.startsWith('https://mail.google.com/mail/?view=cm&fs=1&to=')).toBe(true);
    expect(url).toContain('to=estimates%40example.com');
    expect(url).toContain('su=AC%20%26%20Heat%3F%20%231%20Estimate%20%2B%20Quote');
    expect(url).toContain('body=Line%201%20%26%202%0ALine%203%20%3D%20100%25%20%23urgent');
  });

  it('truncates oversized body strings to stay safely under max URL length', () => {
    const longBody = 'Milwaukee HVAC details line.\n'.repeat(120);
    const { url, truncated } = buildGmailComposeUrl({
      recipient: 'estimates@example.com',
      subject: 'Estimate Request',
      body: longBody,
      maxLength: 1900,
    });

    expect(truncated).toBe(true);
    expect(url.length).toBeLessThanOrEqual(1900);
  });

  it('builds valid mailto fallback URL', () => {
    const mailto = buildMailtoUrl({
      recipient: 'estimates@example.com',
      subject: 'Hello & Test',
      body: 'Line A\nLine B',
    });
    expect(mailto).toBe(
      'mailto:estimates%40example.com?subject=Hello%20%26%20Test&body=Line%20A%0ALine%20B',
    );
  });

  it('generates consistent duplicate-submission fingerprints', () => {
    const fp1 = createSubmissionFingerprint(VALID_VALUES);
    const fp2 = createSubmissionFingerprint({
      ...VALID_VALUES,
      fullName: '  JORDAN SMITH ',
      phone: '4145550199',
    });
    expect(fp1).toBe(fp2);
  });
});
