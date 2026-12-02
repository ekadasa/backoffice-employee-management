// Warna badge sesuai dengan status karyawan
export type StatusColor = 'success' | 'warning' | 'danger' | 'neutral';

const STATUS_TO_COLOR: Record<string, StatusColor> = {
  Aktif: 'success',
  Percobaan: 'warning',
  Cuti: 'neutral',
  Nonaktif: 'danger',
};

export function statusToColor(status: string): StatusColor {
  return STATUS_TO_COLOR[status] ?? 'neutral';
}
