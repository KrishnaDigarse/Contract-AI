const API_BASE = import.meta.env.VITE_BACKEND_URL || 'http://127.0.0.1:8000';

/**
 * Upload a legal document (PDF/DOCX/TXT) to the backend for parsing.
 * @param {File} file - The file object from an input element
 * @returns {Promise<Object>} Parsed result with filename, text preview, success, length, vector_db_enabled
 */
export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/parse`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `Upload failed (${response.status})`);
  }

  return response.json();
}

/**
 * Send a query about the uploaded document and get an AI analysis.
 * @param {string} query - The user's question
 * @returns {Promise<Object>} Response with { answer: string }
 */
export async function queryDocument(query) {
  const response = await fetch(`${API_BASE}/query`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `Query failed (${response.status})`);
  }

  return response.json();
}

/**
 * Check the current document status on the backend.
 * @returns {Promise<Object>} Status object with has_document, filename, text_length, vector_store_ready, etc.
 */
export async function getDocumentStatus() {
  const response = await fetch(`${API_BASE}/document-status`);

  if (!response.ok) {
    throw new Error('Could not reach backend');
  }

  return response.json();
}

/**
 * Generate and send a legal analysis report via email.
 * @param {string} email - Recipient email address
 * @returns {Promise<Object>} Response with { status: string }
 */
export async function sendEmailReport(email) {
  const response = await fetch(`${API_BASE}/email-report`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `Email report failed (${response.status})`);
  }

  return response.json();
}

/**
 * Clear the current document and all associated data on the backend.
 * @returns {Promise<Object>} Response with { status: string }
 */
export async function clearDocument() {
  const response = await fetch(`${API_BASE}/clear-document`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error('Failed to clear document');
  }

  return response.json();
}

/**
 * Perform a direct FAISS vector similarity search.
 * @param {string} query - Search query
 * @returns {Promise<Object>} Response with { results: Array, count: number }
 */
export async function vectorSearch(query) {
  const response = await fetch(`${API_BASE}/vector-search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error('Vector search failed');
  }

  return response.json();
}
