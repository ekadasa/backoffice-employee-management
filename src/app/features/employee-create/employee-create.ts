import { Component, inject, signal } from '@angular/core';
import { EmployeeData } from '../../core/services/employee-data';
import { EmployeeFormModel, GROUP_OPTIONS, STATUS_OPTIONS } from '../../core/models/employee.model';
import { Router } from '@angular/router';
import { email, form, FormField, min, pattern, required, submit, validate } from '@angular/forms/signals';
import { SelectSearch } from '../../shared/select-search/select-search';

function todayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

@Component({
  imports: [FormField, SelectSearch],
  selector: 'app-employee-create',
  styleUrl: './employee-create.scss',
  templateUrl: './employee-create.html',
})
export class EmployeeCreate {
  readonly #employeesData = inject(EmployeeData);
  readonly #router = inject(Router);

  protected readonly groupOptions = GROUP_OPTIONS;
  protected readonly statusOptions = STATUS_OPTIONS;
  protected readonly isSaving = signal(false);
  protected readonly saveError = signal('');
  readonly #today = todayIso();

  readonly #model = signal<EmployeeFormModel>({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    birthDate: '',
    basicSalary: 0,
    status: '',
    group: '',
    description: '',
  });

  protected readonly employeeForm = form(this.#model, (path) => {
    required(path.username, { message: 'Username tidak boleh kosong.' });
    pattern(path.username, /^[a-zA-Z0-9._]+$/, {
      message: 'Username hanya boleh berisi huruf, angka, titik (.), atau garis bawah (_).',
    });
    required(path.firstName, { message: 'Nama depan tidak boleh kosong.' });
    required(path.lastName, { message: 'Nama belakang tidak boleh kosong.' });

    required(path.email, { message: 'Email tidak boleh kosong.' });
    email(path.email, { message: 'Masukkan alamat email yang valid.' });

    required(path.birthDate, { message: 'Tanggal lahir tidak boleh kosong.' });
    validate(path.birthDate, ({ value }) => {
      const raw = value();
      if (!raw) {
        return undefined;
      }
      return raw.slice(0, 10) > this.#today
        ? { kind: 'maxDate', message: 'Tanggal lahir tidak boleh melibihi hari ini.' }
        : undefined;
    });

    required(path.basicSalary, { message: 'Gaji pokok tidak boleh kosong.' });
    min(path.basicSalary, 1, { message: 'Gaji pokok harus lebih dari 0.' });

    required(path.status, { message: 'Status tidak boleh kosong.' });
    required(path.group, { message: 'Grup tidak boleh kosong.' });
    required(path.description, { message: 'Deskripsi tidak boleh kosong.' });
  });

  protected onGroupChange(group: string): void {
    this.employeeForm.group().value.set(group);
  }

  protected onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    submit(this.employeeForm, async () => {
      this.saveError.set('');
      this.isSaving.set(true);

      try {
        await this.#employeesData.add(this.#model());
        await this.#router.navigate(['/employees']);
      } catch (error) {
        this.saveError.set(
          error instanceof Error ? error.message : 'Gagal menyimpan karyawan. Coba lagi nanti.',
        );
      } finally {
        this.isSaving.set(false);
      }
    });
  }

  protected onCancel(): void {
    void this.#router.navigate(['/employees']);
  }
}
