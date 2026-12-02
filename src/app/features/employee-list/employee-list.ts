import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { EmployeeData, PAGE_SIZES, SortKey } from '../../core/services/employee-data';
import { FormatRpPipe } from '../../shared/pipes/format-rp-pipe';
import { FormatDatePipe } from '../../shared/pipes/format-date-pipe';
import { Employee } from '../../core/models/employee.model';
import { statusToColor } from '../../shared/status-to-color';


type ToastTone = 'warning' | 'danger';

interface ToastMessage {
  readonly message: string;
  readonly tone: ToastTone;
}

@Component({
  imports: [RouterLink, FormatRpPipe, FormatDatePipe],
  selector: 'app-employee-list',
  styleUrl: './employee-list.scss',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  protected readonly data = inject(EmployeeData);
  private readonly router = inject(Router);

  protected readonly pageSizeOptions = PAGE_SIZES;
  protected readonly toast = signal<ToastMessage | null>(null);

  protected readonly shownStart = computed(() =>
    this.data.totalItems() === 0 ? 0 : (this.data.page() - 1) * this.data.pageSize() + 1,
  );

  protected readonly shownEnd = computed(() =>
    Math.min(this.data.page() * this.data.pageSize(), this.data.totalItems()),
  );

  private toastTimer: ReturnType<typeof setTimeout> | undefined;

  protected goToAdd(): void {
    void this.router.navigate(['/employees', 'new']);
  }

  protected goToDetail(id: string): void {
    void this.router.navigate(['/employees', id]);
  }

  protected onEdit(employee: Employee): void {
    this.showToast(` Trigger ubah data ${employee.username} (warna kuning).`, 'warning');
  }

  protected onDelete(employee: Employee): void {
    this.showToast(`Trigger hapus data ${employee.username} (warna merah).`, 'danger');
  }

  protected dismissToast(): void {
    this.toast.set(null);
  }

  protected readonly badgeColor = statusToColor;

  protected sortSymbol(key: SortKey): string {
    if (this.data.sortKey() !== key) {
      return '↕';
    }
    return this.data.sortDirection() === 'asc' ? '▲' : '▼';
  }

  protected ariaSort(key: SortKey): 'none' | 'ascending' | 'descending' {
    if (this.data.sortKey() !== key) {
      return 'none';
    }
    return this.data.sortDirection() === 'asc' ? 'ascending' : 'descending';
  }

  private showToast(message: string, tone: ToastTone): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    this.toast.set({ message, tone });

    this.toastTimer = setTimeout(() => {
      this.toast.set(null);
    }, 3_000);
  }
}
