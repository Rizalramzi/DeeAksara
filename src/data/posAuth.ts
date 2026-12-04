export type PosRole = 'admin' | 'cashier';

export type PosSession = {
  username: string;
  displayName: string;
  role: PosRole;
};

type PosAccount = PosSession & {
  salt: string;
  passwordHash: string;
};

const ACCOUNTS_KEY = 'dee-aksara-pos-accounts-v1';
const SESSION_KEY = 'dee-aksara-pos-session-v1';
const PASSWORD_ITERATIONS = 120_000;

const isPosRole = (value: unknown): value is PosRole => value === 'admin' || value === 'cashier';

const isAccount = (value: unknown): value is PosAccount => {
  if (!value || typeof value !== 'object') return false;
  const account = value as Partial<PosAccount>;
  return typeof account.username === 'string'
    && typeof account.displayName === 'string'
    && isPosRole(account.role)
    && typeof account.salt === 'string'
    && typeof account.passwordHash === 'string';
};

const loadAccounts = (): PosAccount[] => {
  const saved = localStorage.getItem(ACCOUNTS_KEY);
  if (!saved) return [];
  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed) || !parsed.every(isAccount)) {
    throw new Error('Data akun lokal tidak valid. Hubungi pengelola aplikasi.');
  }
  return parsed;
};

const createSalt = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');

const hashPassword = async (password: string, salt: string) => {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt: new TextEncoder().encode(salt),
    iterations: PASSWORD_ITERATIONS,
    hash: 'SHA-256',
  }, key, 256);
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, '0')).join('');
};

export const getPosSession = (): PosSession | null => {
  try {
    const saved = localStorage.getItem(SESSION_KEY);
    if (!saved) return null;
    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== 'object') return null;
    const session = parsed as Partial<PosSession>;
    return typeof session.username === 'string'
      && typeof session.displayName === 'string'
      && isPosRole(session.role)
      ? { username: session.username, displayName: session.displayName, role: session.role }
      : null;
  } catch (error) {
    console.error('Gagal membaca sesi POS.', error);
    return null;
  }
};

export const savePosSession = (session: PosSession) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const clearPosSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

export const getPosAccounts = (): PosSession[] =>
  loadAccounts().map(({ username, displayName, role }) => ({ username, displayName, role }));

export const hasPosAccounts = () => loadAccounts().length > 0;

export const createPosAccount = async (
  displayName: string,
  username: string,
  password: string,
  role: PosRole,
): Promise<PosSession> => {
  const name = displayName.trim();
  const normalizedUsername = username.trim().toLowerCase();
  if (!name) throw new Error('Nama wajib diisi.');
  if (!/^[a-z0-9._-]{3,30}$/.test(normalizedUsername)) {
    throw new Error('Username harus 3–30 karakter dan hanya boleh berisi huruf, angka, titik, garis bawah, atau tanda hubung.');
  }
  if (password.length < 8) throw new Error('Password minimal 8 karakter.');

  const accounts = loadAccounts();
  if (accounts.some((account) => account.username === normalizedUsername)) {
    throw new Error('Username sudah digunakan.');
  }

  const salt = createSalt();
  const account: PosAccount = {
    username: normalizedUsername,
    displayName: name,
    role,
    salt,
    passwordHash: await hashPassword(password, salt),
  };
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, account]));
  return { username: account.username, displayName: account.displayName, role: account.role };
};

export const authenticatePosAccount = async (username: string, password: string): Promise<PosSession | null> => {
  const normalizedUsername = username.trim().toLowerCase();
  const account = loadAccounts().find((item) => item.username === normalizedUsername);
  if (!account || !password) return null;
  const attemptedHash = await hashPassword(password, account.salt);
  if (attemptedHash !== account.passwordHash) return null;
  return { username: account.username, displayName: account.displayName, role: account.role };
};
