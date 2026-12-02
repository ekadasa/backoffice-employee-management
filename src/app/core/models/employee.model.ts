// Data employee sesuai spesifikasi
// description diganti string (di spesifikasi datetime, mungkin typo)
// birthDate disimpan sebagai string YYYY-MM-DD
export interface Employee {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  birthDate: string;
  basicSalary: number;
  status: string;
  group: string;
  description: string;
}

export type EmployeeFormModel = Omit<Employee, 'id'>;

export const GROUP_OPTIONS: readonly string[] = [
  'IT',
  'Layanan Pelanggan',
  'Sumber Daya Manusia',
  'Keuangan',
  'Operasional',
  'Hukum',
  'Pemasaran',
  'Operasional',
  'Desain',
  'Produksi',
];

export const STATUS_OPTIONS: readonly string[] = [
  'Aktif',
  'Percobaan',
  'Cuti',
  'Nonaktif',
];
