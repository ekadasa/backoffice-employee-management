import { Component, inject, signal } from '@angular/core';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faEye, faEyeSlash, faLock, faUser } from '@fortawesome/free-solid-svg-icons';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [FormField, FaIconComponent],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  readonly #auth = inject(Auth);
  readonly #router = inject(Router);

  readonly #credentials = signal({ username: '', password: '' });
  protected readonly loginError = signal('');
  protected readonly showPassword = signal(false);

  protected readonly faUser = faUser;
  protected readonly faLock = faLock;
  protected readonly faEye = faEye;
  protected readonly faEyeSlash = faEyeSlash;

  protected readonly loginForm = form(this.#credentials, (path) => {
    required(path.username, { message: 'Username tidak boleh kosong.' });
    required(path.password, { message: 'Password tidak boleh kosong.' });
  });

  protected togglePasswordVisibility(): void {
    this.showPassword.update(visible => !visible);
  }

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
