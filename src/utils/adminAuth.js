const AUTH_KEY = 'kn_admin_session';

export const DEMO_ADMIN = {
  email: 'admin@kreasinusantara.id',
  name: 'Kurator Ekraf',
  role: 'Administrator',
};

export function loginAdmin(email, password) {
  if (!email || !password) {
    return { ok: false, error: 'Email dan password wajib diisi.' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password minimal 6 karakter.' };
  }
  const session = {
    email: email.trim(),
    name: email.trim().toLowerCase() === DEMO_ADMIN.email ? DEMO_ADMIN.name : 'Admin Ekraf',
    role: 'Administrator',
    loggedInAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(AUTH_KEY, JSON.stringify(session));
  } catch {
    // ignore
  }
  return { ok: true, session };
}

export function getAdminSession() {
  try {
    const raw = window.localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function logoutAdmin() {
  try {
    window.localStorage.removeItem(AUTH_KEY);
  } catch {
    // ignore
  }
}
