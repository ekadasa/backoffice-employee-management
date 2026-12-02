import { Component, computed, inject, input } from '@angular/core';
import { FormatRpPipe } from '../../shared/pipes/format-rp-pipe';
import { FormatDatePipe } from '../../shared/pipes/format-date-pipe';
import { EmployeeData } from '../../core/services/employee-data';
import { Router } from '@angular/router';
import { statusToColor } from '../../shared/status-to-color';

@Component({
  imports: [FormatRpPipe, FormatDatePipe],
  selector: 'app-employee-detail',
  styleUrl: './employee-detail.scss',
  templateUrl: './employee-detail.html',
})
export class EmployeeDetail {
  readonly id = input.required<string>();

  readonly #router = inject(Router);
  protected readonly data = inject(EmployeeData);

  protected readonly employee = computed(() => this.data.getById(this.id()));
  protected readonly badgeColor = statusToColor;

  protected goBack(): void {
    this.#router.navigate(['/employees']);
  }
}
