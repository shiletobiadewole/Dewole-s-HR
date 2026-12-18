import React, {useMemo, useRef, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Info,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react';
import {APP_CONFIG} from '../config';
import {
  COUNTRIES,
  EXPERIENCE_RANGES,
  RECRUITMENT_POSITIONS,
} from '../data/dewoleData';
import type {
  CountryOption,
  ExperienceRange,
  RecruitmentPosition,
} from '../types';

interface RecruitmentPageProps {
  initialPosition?: RecruitmentPosition;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  country?: string;
  localPhone?: string;
  yearsOfExperience?: string;
  position?: string;
  cvFile?: string;
}

interface WebhookDisplayState {
  outcome: 'qualified' | 'disqualified';
  exactMessage: string;
}

/**
 * Formats a selected country calling code + local phone input into E.164 international format.
 * Safeguards against duplicating the calling code if the applicant enters it manually.
 */
export function buildE164WhatsAppNumber(
  dialCode: string,
  localInput: string,
): {e164: string; valid: boolean} {
  const codeDigits = dialCode.replace(/\D/g, '');
  let digits = localInput.replace(/\D/g, '');

  // If user pasted full international number starting with the same country code, strip duplicate
  if (digits.startsWith('00' + codeDigits)) {
    digits = digits.slice(2 + codeDigits.length);
  } else if (digits.startsWith(codeDigits) && digits.length > codeDigits.length + 6) {
    digits = digits.slice(codeDigits.length);
  }

  // Strip single leading trunk zero (e.g., 0801... -> 801... or 07700... -> 7700...)
  if (digits.startsWith('0') && digits.length >= 8) {
    digits = digits.slice(1);
  }

  const combined = `${codeDigits}${digits}`;
  const valid = digits.length >= 6 && combined.length >= 8 && combined.length <= 15;
  return {e164: digits ? `+${combined}` : `+${codeDigits}`, valid};
}

function validateCvFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const hasAllowedExt = APP_CONFIG.ACCEPTED_CV_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext),
  );
  if (!hasAllowedExt) {
    return `Accepted formats are PDF, DOC, and DOCX (${APP_CONFIG.ACCEPTED_CV_EXTENSIONS.join(', ')}).`;
  }
  const maxBytes = APP_CONFIG.MAX_CV_SIZE_MB * 1024 * 1024;
  if (file.size === 0) {
    return 'The selected file appears empty. Please choose a valid CV document.';
  }
  if (file.size > maxBytes) {
    return `File exceeds the maximum upload size of ${APP_CONFIG.MAX_CV_SIZE_MB} MB.`;
  }
  return null;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function detectDisqualification(payload: Record<string, unknown>, httpStatus: number): boolean {
  if (httpStatus === 422 || httpStatus === 403) return true;
  if (payload.disqualified === true) return true;
  if (payload.qualified === false) return true;
  if (payload.accepted === false) return true;

  const statusVal = typeof payload.status === 'string' ? payload.status.toLowerCase() : '';
  const decisionVal = typeof payload.decision === 'string' ? payload.decision.toLowerCase() : '';
  const outcomeVal = typeof payload.outcome === 'string' ? payload.outcome.toLowerCase() : '';

  const disqualifyingTokens = ['disqualified', 'rejected', 'declined', 'not_qualified', 'not-qualified', 'ineligible'];
  return [statusVal, decisionVal, outcomeVal].some((val) =>
    disqualifyingTokens.includes(val),
  );
}

export const RecruitmentPage: React.FC<RecruitmentPageProps> = ({
  initialPosition,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(COUNTRIES[0]);
  const [localPhone, setLocalPhone] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState<ExperienceRange | ''>('');
  const [position, setPosition] = useState<RecruitmentPosition | ''>(
    initialPosition ?? '',
  );
  const [coverLetter, setCoverLetter] = useState('');
  const [cvFile, setCvFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [networkError, setNetworkError] = useState<string>('');
  const [webhookResult, setWebhookResult] = useState<WebhookDisplayState | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const statusRegionRef = useRef<HTMLDivElement | null>(null);

  const whatsappPreview = useMemo(
    () => buildE164WhatsAppNumber(selectedCountry.dialCode, localPhone),
    [selectedCountry.dialCode, localPhone],
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validationMsg = validateCvFile(file);
    if (validationMsg) {
      setCvFile(null);
      setErrors((prev) => ({...prev, cvFile: validationMsg}));
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setCvFile(file);
    setErrors((prev) => ({...prev, cvFile: undefined}));
  };

  const handleRemoveFile = () => {
    setCvFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setErrors((prev) => ({...prev, cvFile: undefined}));
  };

  const validateAll = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Full name is required (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!selectedCountry?.name) {
      next.country = 'Please select your country / location.';
    }
    if (!whatsappPreview.valid) {
      next.localPhone =
        'Enter a valid WhatsApp phone number (without duplicating the country code if unsure).';
    }
    if (!yearsOfExperience) {
      next.yearsOfExperience = 'Please select your years of experience.';
    }
    if (!position) {
      next.position = 'Please select the position you are applying for.';
    }
    if (!cvFile) {
      next.cvFile = 'CV upload is required (PDF, DOC, or DOCX).';
    } else {
      const fileErr = validateCvFile(cvFile);
      if (fileErr) next.cvFile = fileErr;
    }
    return next;
  };

  const sendMultipartToN8n = async (
    formData: FormData,
  ): Promise<{status: number; bodyText: string}> => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), APP_CONFIG.WEBHOOK_TIMEOUT_MS);

    try {
      // Using fetch() with FormData and NO custom headers keeps this a CORS simple POST
      // and avoids triggering an OPTIONS preflight that can block n8n webhook-test listeners.
      setUploadProgress(45);
      const response = await fetch(APP_CONFIG.N8N_RECRUITMENT_WEBHOOK_URL, {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      });
      setUploadProgress(100);
      const bodyText = await response.text();
      return {status: response.status, bodyText};
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('TIMEOUT_ERROR');
      }
      throw new Error('NETWORK_ERROR');
    } finally {
      window.clearTimeout(timer);
    }
  };

  const extractN8nObject = (raw: unknown): Record<string, unknown> | null => {
    if (!raw || typeof raw !== 'object') return null;
    if (Array.isArray(raw)) {
      const first = raw[0];
      return first && typeof first === 'object' ? (first as Record<string, unknown>) : null;
    }
    const obj = raw as Record<string, unknown>;
    if (obj.json && typeof obj.json === 'object' && !Array.isArray(obj.json)) {
      return obj.json as Record<string, unknown>;
    }
    if (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data)) {
      return obj.data as Record<string, unknown>;
    }
    return obj;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return; // Prevent duplicate submissions

    setNetworkError('');
    setWebhookResult(null);

    const validationErrors = validateAll();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = Object.keys(validationErrors)[0];
      const fieldMap: Record<string, string> = {
        fullName: 'rec-full-name',
        email: 'rec-email',
        country: 'rec-country',
        localPhone: 'rec-whatsapp-local',
        yearsOfExperience: 'rec-experience',
        position: 'rec-position',
        cvFile: 'rec-cv-input',
      };
      const elId = fieldMap[firstErrorField];
      if (elId) document.getElementById(elId)?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);
    setUploadProgress(0);

    // Construct multipart/form-data payload with binary CV file
    const formData = new FormData();
    formData.append('Name', fullName.trim());
    formData.append('Email', email.trim());
    formData.append('WhatsApp Number', whatsappPreview.e164);
    formData.append('Country', selectedCountry.name);
    formData.append('Location', selectedCountry.name);
    formData.append('Country Calling Code', selectedCountry.dialCode);
    formData.append('Years of Experience', yearsOfExperience);
    formData.append('Position', position);
    formData.append('Cover Letter', coverLetter.trim());
    if (cvFile) {
      formData.append('CV', cvFile, cvFile.name);
    }

    try {
      const response = await sendMultipartToN8n(formData);

      let parsedRaw: unknown = null;
      try {
        parsedRaw = response.bodyText ? JSON.parse(response.bodyText) : null;
      } catch {
        parsedRaw = null;
      }

      const parsed = extractN8nObject(parsedRaw);

      if (!parsed) {
        if (response.status >= 500) {
          setNetworkError(
            `The recruitment webhook returned a server error (HTTP ${response.status}) without a valid JSON response.`,
          );
        } else {
          setNetworkError(
            `The recruitment webhook responded (HTTP ${response.status}) without a valid JSON message.`,
          );
        }
        return;
      }

      const webhookMessage =
        typeof parsed.message === 'string'
          ? parsed.message.trim()
          : typeof parsed.output === 'string'
            ? parsed.output.trim()
            : '';

      if (!webhookMessage) {
        setNetworkError(
          `The webhook responded (HTTP ${response.status}), but no "message" property was returned in the JSON payload. Please check the Respond to Webhook node output.`,
        );
        return;
      }

      // Check for server-level errors that aren't structured qualification responses
      const isDisqualified = detectDisqualification(parsed, response.status);
      if (response.status >= 500 && !isDisqualified) {
        setNetworkError(webhookMessage);
        return;
      }

      // Strictly display the EXACT message returned by n8n — never rewrite or substitute.
      setWebhookResult({
        outcome: isDisqualified ? 'disqualified' : 'qualified',
        exactMessage: webhookMessage,
      });

      if (!isDisqualified) {
        setFullName('');
        setEmail('');
        setLocalPhone('');
        setYearsOfExperience('');
        setPosition('');
        setCoverLetter('');
        setCvFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }

      window.setTimeout(() => {
        statusRegionRef.current?.focus();
      }, 60);
    } catch (err) {
      const code = err instanceof Error ? err.message : 'UNKNOWN';
      const isHttpsPage =
        typeof window !== 'undefined' && window.location.protocol === 'https:';
      const isHttpLocalhost = APP_CONFIG.N8N_RECRUITMENT_WEBHOOK_URL.startsWith(
        'http://localhost',
      );

      if (code === 'TIMEOUT_ERROR') {
        setNetworkError(
          'The request timed out while waiting for the n8n webhook response. Make sure the workflow finishes cleanly and ends with a Respond to Webhook node.',
        );
      } else if (isHttpsPage && isHttpLocalhost) {
        setNetworkError(
          'Your browser blocked sending from this HTTPS page to http://localhost:5678 (Mixed Content / Private Network restriction). To test live with n8n, either expose n8n via an HTTPS tunnel (e.g. ngrok / Cloudflare Tunnel) and update the URL in src/config.ts, or run this site locally on http://localhost:3000 while clicking "Listen for test event" in n8n.',
        );
      } else {
        setNetworkError(
          'Unable to reach the recruitment webhook endpoint. Verify that n8n is running, click "Listen for test event" in your Webhook node (for /webhook-test/ URLs), and confirm CORS allows this origin.',
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full pt-16">
      {/* Header Band — Deep Atlantic Navy */}
      <section className="bg-[#171315] text-[#F3E4C9] py-16 lg:py-20 border-b border-[rgba(243,228,201,0.18)]">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E56B6F]">
            Dewole&apos;s HR · Recruitment Application
          </p>
          <h1
            className="font-display font-bold text-4xl sm:text-6xl leading-[0.98]"
            style={{textWrap: 'balance'}}
          >
            Apply Now
          </h1>
          <p className="text-base sm:text-lg text-[#E7D6B9] leading-relaxed max-w-2xl">
            Good businesses need good people. Good people deserve opportunities that recognise their value. All fields below are required except the cover letter.
          </p>
        </div>
      </section>

      {/* Main Application Surface — Muted Sage & High-Contrast Warm Paper Form */}
      <section className="bg-[#D3D4C0] text-[#171315] py-14 lg:py-20">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-8">
          {/* Webhook Response Display Region (EXACT message from n8n) */}
          {webhookResult && (
            <div
              ref={statusRegionRef}
              tabIndex={-1}
              role={webhookResult.outcome === 'disqualified' ? 'alert' : 'status'}
              aria-live="polite"
              className={`p-7 sm:p-8 border-2 space-y-3 focus:outline-none ${
                webhookResult.outcome === 'qualified'
                  ? 'bg-[#171315] text-[#F3E4C9] border-[#171315]'
                  : 'bg-[#FBF4E7] text-[#171315] border-[#7F1D1D]'
              }`}
            >
              <div className="flex items-start gap-3">
                {webhookResult.outcome === 'qualified' ? (
                  <CheckCircle2
                    className="w-6 h-6 text-[#E56B6F] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <Info
                    className="w-6 h-6 text-[#7F1D1D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <div className="space-y-2">
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                      webhookResult.outcome === 'qualified'
                        ? 'text-[#E56B6F]'
                        : 'text-[#7F1D1D]'
                    }`}
                  >
                    {webhookResult.outcome === 'qualified'
                      ? 'Application Response'
                      : 'Application Status Notice'}
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed whitespace-pre-line">
                    {webhookResult.exactMessage}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Network / Technical Error Banner */}
          {networkError && (
            <div
              role="alert"
              aria-live="assertive"
              className="p-5 bg-[#FEE2E2] text-[#7F1D1D] border-2 border-[#7F1D1D] flex items-start gap-3 text-sm leading-relaxed"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">Submission Error — Application Not Confirmed</p>
                <p>{networkError}</p>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-[#FBF4E7] border border-[rgba(23,19,21,0.22)] p-6 sm:p-10 space-y-7"
          >
            {/* 1 & 2: Full Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="rec-full-name"
                  className="block text-sm font-semibold text-[#171315]"
                >
                  Full Name <span className="text-[#7F1D1D]" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <input
                  id="rec-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-rec-full-name' : undefined}
                  placeholder="Enter your full name"
                  className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] placeholder:text-[#4E4548] border border-[rgba(23,19,21,0.38)] focus:border-[#171315] focus:outline-none text-base"
                />
                {errors.fullName && (
                  <p id="err-rec-full-name" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="rec-email"
                  className="block text-sm font-semibold text-[#171315]"
                >
                  Email Address <span className="text-[#7F1D1D]" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <input
                  id="rec-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-rec-email' : undefined}
                  placeholder="you@example.com"
                  className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] placeholder:text-[#4E4548] border border-[rgba(23,19,21,0.38)] focus:border-[#171315] focus:outline-none text-base"
                />
                {errors.email && (
                  <p id="err-rec-email" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* 3 & 4: Location (10 Countries) + WhatsApp Number with auto-updating code */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="rec-country"
                  className="block text-sm font-semibold text-[#171315]"
                >
                  Location / Country <span className="text-[#7F1D1D]" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <select
                  id="rec-country"
                  name="country"
                  required
                  value={selectedCountry.name}
                  onChange={(e) => {
                    const found = COUNTRIES.find((c) => c.name === e.target.value);
                    if (found) setSelectedCountry(found);
                  }}
                  aria-invalid={Boolean(errors.country)}
                  aria-describedby={errors.country ? 'err-rec-country' : 'help-rec-country'}
                  className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] border border-[rgba(23,19,21,0.38)] focus:border-[#171315] focus:outline-none text-base"
                >
                  {COUNTRIES.map((country) => (
                    <option key={country.iso} value={country.name}>
                      {country.name} ({country.dialCode})
                    </option>
                  ))}
                </select>
                {errors.country ? (
                  <p id="err-rec-country" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.country}</span>
                  </p>
                ) : (
                  <p id="help-rec-country" className="text-xs text-[#4E4548]">
                    Selecting a country automatically updates your WhatsApp calling code.
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="rec-whatsapp-local"
                  className="block text-sm font-semibold text-[#171315]"
                >
                  WhatsApp Number <span className="text-[#7F1D1D]" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <div className="flex items-stretch">
                  <span
                    aria-label={`Country calling code ${selectedCountry.dialCode}`}
                    className="inline-flex items-center px-3.5 bg-[#171315] text-[#F3E4C9] text-sm font-semibold tabular-nums border border-r-0 border-[#171315] shrink-0"
                  >
                    {selectedCountry.dialCode}
                  </span>
                  <input
                    id="rec-whatsapp-local"
                    name="whatsappLocal"
                    type="tel"
                    inputMode="tel"
                    required
                    value={localPhone}
                    onChange={(e) => setLocalPhone(e.target.value)}
                    aria-invalid={Boolean(errors.localPhone)}
                    aria-describedby={errors.localPhone ? 'err-rec-phone' : 'help-rec-phone'}
                    placeholder={selectedCountry.exampleLocal}
                    className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] placeholder:text-[#4E4548] border border-[rgba(23,19,21,0.38)] focus:border-[#171315] focus:outline-none text-base"
                  />
                </div>
                {errors.localPhone ? (
                  <p id="err-rec-phone" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.localPhone}</span>
                  </p>
                ) : (
                  <p id="help-rec-phone" className="text-xs text-[#4E4548] tabular-nums">
                    Formatted for submission: <strong className="text-[#171315]">{whatsappPreview.e164}</strong> (duplicate codes removed automatically).
                  </p>
                )}
              </div>
            </div>

            {/* 5 & 6: Years of Experience + Position Applying For */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="rec-experience"
                  className="block text-sm font-semibold text-[#171315]"
                >
                  Years of Experience <span className="text-[#7F1D1D]" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <select
                  id="rec-experience"
                  name="yearsOfExperience"
                  required
                  value={yearsOfExperience}
                  onChange={(e) =>
                    setYearsOfExperience(e.target.value as ExperienceRange | '')
                  }
                  aria-invalid={Boolean(errors.yearsOfExperience)}
                  aria-describedby={errors.yearsOfExperience ? 'err-rec-exp' : undefined}
                  className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] border border-[rgba(23,19,21,0.38)] focus:border-[#171315] focus:outline-none text-base"
                >
                  <option value="">Select years of experience</option>
                  {EXPERIENCE_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
                {errors.yearsOfExperience && (
                  <p id="err-rec-exp" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.yearsOfExperience}</span>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="rec-position"
                  className="block text-sm font-semibold text-[#171315]"
                >
                  Position Applying For <span className="text-[#7F1D1D]" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <select
                  id="rec-position"
                  name="position"
                  required
                  value={position}
                  onChange={(e) =>
                    setPosition(e.target.value as RecruitmentPosition | '')
                  }
                  aria-invalid={Boolean(errors.position)}
                  aria-describedby={errors.position ? 'err-rec-pos' : undefined}
                  className="w-full min-h-[48px] px-4 py-3 bg-white text-[#171315] border border-[rgba(23,19,21,0.38)] focus:border-[#171315] focus:outline-none text-base"
                >
                  <option value="">Select a position</option>
                  {RECRUITMENT_POSITIONS.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>
                {errors.position && (
                  <p id="err-rec-pos" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.position}</span>
                  </p>
                )}
              </div>
            </div>

            {/* 7: Cover Letter (Optional) */}
            <div className="space-y-2">
              <label
                htmlFor="rec-cover-letter"
                className="block text-sm font-semibold text-[#171315]"
              >
                Tell us about yourself and share a project you completed recently. What was your contribution, and what did you learn?{' '}
                <span className="font-normal text-[#4E4548]">(Optional)</span>
              </label>
              <textarea
                id="rec-cover-letter"
                name="coverLetter"
                rows={5}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Write your response here (optional)..."
                className="w-full px-4 py-3 bg-white text-[#171315] placeholder:text-[#4E4548] border border-[rgba(23,19,21,0.38)] focus:border-[#171315] focus:outline-none text-base leading-relaxed"
              />
            </div>

            {/* 8: CV Upload (Required — PDF, DOC, DOCX) */}
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="rec-cv-input"
                  className="block text-sm font-semibold text-[#171315]"
                >
                  CV Upload <span className="text-[#7F1D1D]" aria-hidden="true">*</span>
                  <span className="sr-only"> (required)</span>
                </label>
                <p id="help-rec-cv" className="text-xs text-[#4E4548] mt-1">
                  Accepted formats: PDF, DOC, DOCX · Maximum size: {APP_CONFIG.MAX_CV_SIZE_MB} MB.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <label
                  htmlFor="rec-cv-input"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 bg-[#171315] text-[#F3E4C9] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#E56B6F] hover:text-[#171315] transition-colors cursor-pointer self-start"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>{cvFile ? 'Replace CV File' : 'Select CV File'}</span>
                </label>
                <input
                  ref={fileInputRef}
                  id="rec-cv-input"
                  name="cv"
                  type="file"
                  accept={APP_CONFIG.ACCEPTED_CV_ACCEPT_ATTR}
                  onChange={handleFileChange}
                  aria-required="true"
                  aria-invalid={Boolean(errors.cvFile)}
                  aria-describedby={errors.cvFile ? 'err-rec-cv' : 'help-rec-cv'}
                  className="sr-only"
                />

                {cvFile && (
                  <div className="flex items-center gap-3 px-4 py-2.5 bg-white border border-[rgba(23,19,21,0.28)] max-w-full">
                    <FileText className="w-4 h-4 text-[#171315] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#171315] truncate">
                        {cvFile.name}
                      </p>
                      <p className="text-[11px] text-[#4E4548] tabular-nums">
                        {formatFileSize(cvFile.size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      aria-label={`Remove selected file ${cvFile.name}`}
                      className="ml-2 p-1.5 text-[#4E4548] hover:text-[#7F1D1D]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {errors.cvFile && (
                <p id="err-rec-cv" className="flex items-center gap-1.5 text-xs font-medium text-[#7F1D1D]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.cvFile}</span>
                </p>
              )}

              {/* Upload progress bar during live POST */}
              {submitting && (
                <div className="pt-2 space-y-1.5" aria-live="polite">
                  <div className="flex items-center justify-between text-xs text-[#2F292B]">
                    <span>Uploading CV &amp; awaiting webhook response…</span>
                    <span className="tabular-nums font-semibold">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 w-full bg-[#D3D4C0] overflow-hidden">
                    <div
                      className="h-full bg-[#171315] transition-all duration-200"
                      style={{width: `${uploadProgress}%`}}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Submit */}
            <div className="pt-4 border-t border-[rgba(23,19,21,0.14)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#4E4548]">
                Every application is reviewed carefully by our recruitment team.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[52px] min-w-[230px] px-8 py-3.5 bg-[#E56B6F] text-[#171315] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#ec8185] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2 shrink-0"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{submitting ? 'Submitting…' : 'Submit Application'}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
