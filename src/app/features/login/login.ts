import { Component, inject, signal } from '@angular/core';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [FormField],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  readonly #auth = inject(Auth);
  readonly #router = inject(Router);

  readonly #credentials = signal({ username: '', password: '' });
  protected readonly loginError = signal('');

  protected readonly loginForm = form(this.#credentials, (path) => {
    required(path.username, { message: 'Username tidak boleh kosong.' });
    required(path.password, { message: 'Password tidak boleh kosong.' });
  });

  protected onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    submit(this.loginForm, async () => {
      const { username, password } = this.#credentials();
      const isSuccess = this.#auth.login(username, password);

      if (isSuccess) {
        this.loginError.set('');
        await this.#router.navigate(['/employees']);
      } else {
        this.loginError.set(`Username atau password salah.`);
      }
    });
  }
}
