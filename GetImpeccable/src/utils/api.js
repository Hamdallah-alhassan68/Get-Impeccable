/**
 * GET IMPECCABLE — form submission helper.
 *
 * Sends form data to the PHP/MySQL API so we can receive it in the database.
 *
 * To change where the API lives, either:
 *   1. Set VITE_API_BASE in a .env file (e.g. VITE_API_BASE=http://localhost/Get-Impeccable-1/api), or
 *   2. Edit the DEFAULT_API_BASE below.
 */
const DEFAULT_API_BASE = "http://localhost/Get-Impeccable-1/api";

function getApiBase() {
  if (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE) {
    return import.meta.env.VITE_API_BASE;
  }
  return DEFAULT_API_BASE;
}

/**
 * @param {string} type  contact | newsletter | partner | delegate | donation | class | opportunity
 * @param {object} payload
 * @returns {Promise<{ok: boolean, data: any}>}
 */
export async function submitForm(type, payload) {
  try {
    const res = await fetch(`${getApiBase()}/submit.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, ...payload }),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: Boolean(res.ok), data };
  } catch {
    return { ok: false, data: { error: "Network error" } };
  }
}

export default submitForm;
