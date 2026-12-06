/**
 * Sends a form to the PHP handler on Hostinger (public/api/send.php),
 * which emails it to info@danlogics.com. Replaces Blink's email service.
 */
export type FormKind = 'brief' | 'project' | 'session';

export async function sendForm(kind: FormKind, fields: Record<string, string | string[] | undefined>) {
  const res = await fetch('/api/send.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ kind, fields, website: '' }),
  });
  let data: { ok?: boolean; error?: string } = {};
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
}
