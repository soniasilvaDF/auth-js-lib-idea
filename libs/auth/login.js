import { AuthClient } from './auth.js';

export const loginTemplate = `
<form id="auth-login-form" class="auth-login-form" novalidate>
  <h1 class="auth-login-title">Entrar</h1>

  <label class="auth-login-field">
    <span class="auth-login-label">E-mail</span>
    <input id="auth-email" type="email" placeholder="nome@exemplo.com" required />
  </label>

  <label class="auth-login-field">
    <span class="auth-login-label">Password</span>
    <input id="auth-password" type="password" placeholder="********" required />
  </label>

  <button id="auth-submit" type="submit" class="auth-login-button">Entrar</button>

  <p id="auth-error" class="auth-login-error" aria-live="polite" hidden></p>
</form>
`;

const DEFAULT_OPTIONS = {
  formSelector: '#auth-login-form',
  emailSelector: '#auth-email',
  passwordSelector: '#auth-password',
  submitButtonSelector: '#auth-submit',
  errorSelector: '#auth-error',
  authClient: new AuthClient({ baseUrl: '', loginPath: '/login' }),
};

export function mountLoginForm(options = {}) {
  const {
    formSelector,
    emailSelector,
    passwordSelector,
    submitButtonSelector,
    errorSelector,
    authClient,
  } = { ...DEFAULT_OPTIONS, ...options };

  const form = document.querySelector(formSelector);
  const emailInput = document.querySelector(emailSelector);
  const passwordInput = document.querySelector(passwordSelector);
  const errorMessage = document.querySelector(errorSelector);

  if (!form || !emailInput || !passwordInput || !errorMessage) {
    throw new Error('Auth login form elements not found');
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    errorMessage.textContent = '';
    errorMessage.setAttribute('hidden', '');

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
      errorMessage.textContent = 'Por favor, preencha todos os campos.';
      errorMessage.removeAttribute('hidden');
      return;
    }

    try {
      await authClient.login(email, password);
      window.location.reload();
    } catch (error) {
      errorMessage.textContent = error.message || 'Login failed';
      errorMessage.removeAttribute('hidden');
    }
  });

  return {
    authClient,
    setEndpoint: authClient.setEndpoint.bind(authClient),
  };
}
