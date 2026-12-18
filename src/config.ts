/**
 * Central configuration for Dewole's integrations and editable limits.
 * Keep all external endpoints in this single file — do not scatter URLs across components.
 */

export const APP_CONFIG = {
  /**
   * Direct n8n Recruitment Application webhook URL (local development / test URL).
   * The recruitment form sends a POST request with multipart/form-data (binary CV file).
   */
  N8N_RECRUITMENT_WEBHOOK_URL:
    'http://localhost:5678/webhook-test/5c1be59e-9a18-4777-ab4e-5a4e579e261d',

  /**
   * Request timeout (milliseconds) when waiting for n8n Respond to Webhook node.
   */
  WEBHOOK_TIMEOUT_MS: 20000,

  /**
   * Configurable maximum CV file upload size in megabytes.
   */
  MAX_CV_SIZE_MB: 5,

  /**
   * Accepted CV document extensions and MIME types.
   */
  ACCEPTED_CV_EXTENSIONS: ['.pdf', '.doc', '.docx'] as const,
  ACCEPTED_CV_ACCEPT_ATTR:
    '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document',

  /**
   * Placeholder for your future n8n AI chatbot endpoint URL.
   * Leave empty until connected; the chat widget clearly communicates when unconfigured.
   */
  N8N_CHAT_ENDPOINT: '' as string,

  /**
   * Placeholder canonical domain for SEO metadata (replace on deployment).
   */
  CANONICAL_BASE_URL: 'https://example.com',
} as const;
