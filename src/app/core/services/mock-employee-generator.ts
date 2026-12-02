import { GROUP_OPTIONS, STATUS_OPTIONS, Employee } from '../models/employee.model';

const FIRST_NAMES = [
  'Adi',
  'Agus',
  'Aisyah',
  'Aldi',
  'Amalia',
  'Andi',
  'Anisa',
  'Arif',
  'Ayu',
  'Bagas',
  'Bambang',
  'Bayu',
  'Budi',
  'Cahya',
  'Citra',
  'Daffa',
  'Dedi',
  'Dewi',
  'Dimas',
  'Dina',
  'Dwi',
  'Eka',
  'Eko',
  'Fajar',
  'Farah',
  'Fauzi',
  'Fitri',
  'Gilang',
  'Hadi',
  'Hendra',
  'Indah',
  'Indra',
  'Intan',
  'Irfan',
  'Joko',
  'Kartika',
  'Kevin',
  'Lestari',
  'Lukman',
  'Maya',
  'Mega',
  'Nadia',
  'Naufal',
  'Novi',
  'Nur',
  'Putra',
  'Putri',
  'Rahmat',
  'Rama',
  'Rina',
  'Rizky',
  'Sari',
  'Satria',
  'Setiawan',
  'Siti',
  'Sri',
  'Taufik',
  'Teguh',
  'Tri',
  'Utami',
  'Wahyu',
  'Wulan',
  'Yanti',
  'Yuda',
  'Yusuf',
  'Zahra',
] as const;

const LAST_NAMES = [
  'Pratama',
  'Wijaya',
  'Kusuma',
  'Hidayat',
  'Nugroho',
  'Santoso',
  'Setiawan',
  'Lestari',
  'Wibowo',
  'Permana',
  'Purnama',
  'Kurnia',
  'Rahmawati',
  'Ramadhan',
  'Maulana',
  'Hakim',
  'Siregar',
  'Nasution',
  'Harahap',
  'Sitorus',
  'Simanjuntak',
  'Ginting',
  'Tarigan',
  'Susanto',
  'Tanaka',
  'Wulandari',
  'Anggraini',
  'Safitri',
  'Febrianti',
  'Maharani',
  'Utomo',
  'Wardana',
  'Yulianto',
  'Gunawan',
  'Halim',
  'Irawan',
  'Suryadi',
  'Suryana',
  'Prabowo',
  'Fadilah',
  'Zulkifli',
  'Firmansyah',
  'Hermawan',
  'Mulyadi',
] as const;

function pad(value: number, length = 2): string {
  return String(value).padStart(length, '0');
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomSalary(minMillions = 6, maxMillions = 20): number {
  const millions = randomInt(minMillions, maxMillions);
  const bonuses = millions === maxMillions ? 0 : randomInt(0, 9);
  return (millions * 1_000_000) + (bonuses * 100_000);
}

export function generateEmployees(count: number): Employee[] {
  const employees: Employee[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = FIRST_NAMES[randomInt(0, FIRST_NAMES.length - 1)];
    const lastName = LAST_NAMES[randomInt(0, LAST_NAMES.length - 1)];
    const username = `${firstName}.${lastName}`.toLowerCase();
    const year = randomInt(1980, 2000);
    const month = (i % 12) + 1;
    const day = (i % 27) + 1;
    const birthDate =`${year}-${pad(month)}-${pad(day)}`;
    const group = GROUP_OPTIONS[i % GROUP_OPTIONS.length];
    const status = STATUS_OPTIONS[i % STATUS_OPTIONS.length];

    employees.push({
      id: `employee-${pad(i + 1, 3)}`,
      username,
      firstName,
      lastName,
      email: `${username}@ekadasa.net`,
      birthDate,
      basicSalary: randomSalary(6, 20),
      status,
      group,
      description: `${firstName} ${lastName} sekarang berstatus ${status}.`,
    });
  }
  return employees;
}

export function nextId(employees: Employee[]): string {
  let max = 0;
  for (const employee of employees) {
    const numeric = Number(employee.id.replace(/\D/g, ''));
    if (!Number.isNaN(numeric)) {
      max = Math.max(max, numeric);
    }
  }
  return `employee-${pad(max + 1, 3)}`;
}
