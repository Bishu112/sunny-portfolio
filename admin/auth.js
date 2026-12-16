// Shared client-side helpers for the static admin portal.
// Credentials and sessions are browser-local; this is suitable only for a
// private/demo portfolio CMS, not as server-side production authentication.
var ADMIN_CREDENTIALS_KEY = 'sunny_admin_credentials';
var ADMIN_SESSION_KEY = 'sunny_admin_session';

function getStoredCredentials() {
  try {
    var raw = localStorage.getItem(ADMIN_CREDENTIALS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

async function hashPassword(password) {
  if (window.crypto && window.crypto.subtle && window.TextEncoder) {
    var bytes = new TextEncoder().encode(String(password));
    var digest = await window.crypto.subtle.digest('SHA-256', bytes);
    var hex = Array.prototype.map.call(new Uint8Array(digest), function(byte) {
      return byte.toString(16).padStart(2, '0');
    }).join('');
    return 'sha256:' + hex;
  }
  // Legacy fallback for older/non-secure browser contexts.
  return String(password);
}

async function passwordMatches(password, storedPassword) {
  var stored = String(storedPassword || '');
  if (stored.indexOf('sha256:') === 0) {
    return (await hashPassword(password)) === stored;
  }
  return String(password) === stored;
}

async function saveAdminCredentials(name, email, password) {
  var credentials = {
    name: String(name || '').trim(),
    email: String(email || '').trim().toLowerCase(),
    password: await hashPassword(password)
  };
  localStorage.setItem(ADMIN_CREDENTIALS_KEY, JSON.stringify(credentials));
}
