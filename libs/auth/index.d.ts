export interface AuthClientOptions {
  loginEndpoint?: string;
  tokenKey?: string;
}

export interface LoginResponse {
  token: string;
}

export declare class AuthClient {
  constructor(options?: AuthClientOptions);
  login(username: string, password: string): Promise<LoginResponse>;
  logout(): void;
  isLoggedIn(): boolean;
}

export interface MountLoginFormOptions {
  formSelector?: string;
  emailSelector?: string;
  passwordSelector?: string;
  submitButtonSelector?: string;
  errorSelector?: string;
  authClient?: AuthClient;
}

export declare const loginTemplate: string;

export declare function mountLoginForm(options?: MountLoginFormOptions): {
  authClient: AuthClient;
};
