/**
 * Cloudflare Turnstile, on the suggestion box.
 *
 * The form already has a honeypot field and a per-sender rate limit,
 * which stop the careless bots. Turnstile is for the rest: it asks the
 * browser to do a little proof-of-work and solve a challenge, with no
 * puzzle for the reader to fail and no tracking of them either, which
 * is why it is this and not a CAPTCHA that makes people identify
 * traffic lights.
 *
 * ## The site key is public and belongs here
 *
 * It is sent to every visitor in the page source by design; it
 * identifies the widget, it does not authorise anything. The secret
 * key is the half that matters and lives only as a Pages secret named
 * TURNSTILE_SECRET, which the function reads and nothing else can.
 *
 * ## Both halves fail open on purpose
 *
 * If the script will not load, the form still submits. If
 * TURNSTILE_SECRET is not set on the environment, the function accepts
 * the submission unverified. That is deliberate: the cost of a wrong
 * rejection here is a reader who took the trouble to send a correction
 * being told to go away, and that is worse than a spam row somebody
 * deletes from the inbox. It also means the code can deploy before the
 * secret is set without taking the form down in between.
 */

/** The widget, as created in the Cloudflare dashboard. */
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGZB8zk22B7t0xuf";

/** The field Turnstile writes its token into, which the form posts. */
export const TURNSTILE_FIELD = "cf-turnstile-response";

export const TURNSTILE_SCRIPT =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
