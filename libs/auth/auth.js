const AUTH_TOKEN_KEY = 'AUTH_TOKEN';

export class AuthClient {
  constructor({ loginEndpoint = '', tokenKey = AUTH_TOKEN_KEY } = {}) {
    this.loginEndpoint = loginEndpoint;
    this.tokenKey = tokenKey;
  }

  async login(username, password) {
    const response = await fetch(this.loginEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
      credentials: 'include',
    });

    const payload = await response.json();

    if (!response.ok) {
      const errorMessage = payload?.message || 'Login failed';
      throw new Error(errorMessage);
    }

    if (payload.token) {
      localStorage.setItem(this.tokenKey, payload.token);
    }

    return payload;
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
  }

  isLoggedIn() {
    return !!localStorage.getItem(this.tokenKey);
  }
}
