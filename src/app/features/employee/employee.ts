import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-employee',
  styleUrl: './employee.scss',
  templateUrl: './employee.html',
})
export class Employee {
  readonly #auth = inject(Auth);
  readonly #router = inject(Router);

  protected readonly username = this.#auth.username;

  protected logout(): void {
    this.#auth.logout();
    void this.#router.navigate(['/login']);
  }
}
