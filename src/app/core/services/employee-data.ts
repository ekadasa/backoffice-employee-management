import { Service, computed, inject, signal } from '@angular/core';
import { Employee, EmployeeFormModel } from '../models/employee.model';
import { MockEmployeeApi } from './mock-employee-api';

export type SortKey =
  | 'username'
  | 'firstName'
  | 'lastName'
  | 'email'
  | 'birthDate'
  | 'basicSalary'
  | 'status'
  | 'group';

export type SortDirection = 'asc' | 'desc';

export const PAGE_SIZES = [5, 10, 20, 50] as const;

@Service()
export class EmployeeData {
  readonly #api = inject(MockEmployeeApi);

  readonly #employees = signal<Employee[]>([]);
  readonly employees = this.#employees.asReadonly();

  readonly loading = signal(false);
  readonly error = signal('');
  readonly saving = signal(false);

  readonly searchGroup = signal('');
  readonly searchName = signal('');
  readonly page = signal(1);
  readonly pageSize = signal<number>(10);
  readonly sortKey = signal<SortKey>('username');
  readonly sortDirection = signal<SortDirection>('asc');

  constructor() {
    this.reload();
  }

  readonly filtered = computed(() => {
    const groupQuery = this.searchGroup().trim().toLowerCase();
    const nameQuery = this.searchName().trim().toLowerCase();

    if (!groupQuery && !nameQuery) {
      return this.employees();
    }

    return this.employees().filter((employee) => {
      const matchesGroup =
        groupQuery === '' || employee.group.toLowerCase().includes(groupQuery);
      const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();
      const matchesName = nameQuery === '' || fullName.includes(nameQuery);
      return matchesGroup && matchesName;
    });
  });

  readonly sorted = computed(() => {
    const items = [...this.filtered()];
    const key = this.sortKey();
    const direction = this.sortDirection() === 'asc' ? 1 : -1;

    items.sort((a, b) => {
      const aValue = a[key];
      const bValue = b[key];

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return (aValue - bValue) * direction;
      }
      return String(aValue).localeCompare(String(bValue)) * direction;
    });

    return items;
  });

  readonly totalItems = computed(() => this.filtered().length);
  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.totalItems() / this.pageSize())),
  );
  readonly paginated = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.sorted().slice(start, start + this.pageSize());
  });

  async reload(): Promise<void> {
    this.loading.set(true);
    this.error.set('');

    try {
      this.#employees.set(await this.#api.list());
    } catch (error) {
      this.#employees.set([]);
      this.error.set(error instanceof Error ? error.message : 'Terjadi kesalahan dalam menunggu server. Coba lagi nanti.');
    } finally {
      this.loading.set(false);
    }
  }

  async add(input: EmployeeFormModel): Promise<Employee> {
    this.saving.set(true);
    try {
      const created = await this.#api.add(input);
      this.#employees.update(items => [created, ...items]);
      return created;
    } finally {
      this.saving.set(false);
    }
  }

  getById(id: string): Employee | undefined {
    console.log('getdata by id', id)
    return this.employees().find(employee => employee.id === id);
  }

  updateSearchGroup(value: string): void {
    this.searchGroup.set(value);
    this.page.set(1);
  }

  updateSearchName(value: string): void {
    this.searchName.set(value);
    this.page.set(1);
  }

  setPage(page: number): void {
    this.page.set(Math.min(Math.max(1, page), this.totalPages()));
  }

  setPageSize(size: number): void {
    this.pageSize.set(size);
    this.page.set(1);
  }

  toggleSort(key: SortKey): void {
    if (this.sortKey() === key) {
      this.sortDirection.update(direction => (direction === 'asc' ? 'desc' : 'asc'));
    } else {
      this.sortKey.set(key);
      this.sortDirection.set('asc');
    }
  }

  clearSearch(): void {
    this.searchGroup.set('');
    this.searchName.set('');
    this.page.set(1);
  }
}
