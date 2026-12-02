import { computed, Service, signal } from '@angular/core';

export const MOCK_USERNAME = 'admin';
export const MOCK_PASSWORD = '12345';

@Service()
export class Auth {
  readonly #username = signal('');
  readonly username = this.#username.asReadonly();
  readonly isLoggedIn = computed(() => this.#username() !== '');

  login(username: string, password: string): boolean {
    const cleanUsername = username.trim();
    const isValid = cleanUsername === MOCK_USERNAME && password === MOCK_PASSWORD;
    if (isValid) {
      this.#username.set(cleanUsername);
    }
    return isValid;
  }

  logout(): void {
    this.#username.set('');
  }
}
