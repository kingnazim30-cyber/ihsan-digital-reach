export function getToken(): string | null {
  return localStorage.getItem('auth_token');
}

export function setToken(token: string): void {
  localStorage.setItem('auth_token', token);
}

export function clearToken(): void {
  localStorage.removeItem('auth_token');
}

export function isAuthenticated(): boolean {
  return !!getToken();
}

export interface UserInfo {
  userId: string;
  email: string;
  role: string;
}

export function getUserInfo(): UserInfo | null {
  const token = getToken();
  if (!token) {
    return null;
  }

  try {
    // Decode JWT payload (simple base64 decode)
    const payload = JSON.parse(atob(token.split('.')[1]));
    return {
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    };
  } catch (error) {
    console.error('Failed to decode token:', error);
    return null;
  }
}

export function isClient(): boolean {
  const userInfo = getUserInfo();
  return userInfo?.role === 'CLIENT' || userInfo?.role === 'client';
}

export function isAdmin(): boolean {
  const userInfo = getUserInfo();
  return userInfo?.role === 'ADMIN' || userInfo?.role === 'admin';
}
