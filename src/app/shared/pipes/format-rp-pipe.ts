import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatRp',
})
export class FormatRpPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    return formatRpValue(value);
  }
}

// Spesifikasi format adalah Rp. xx.xxx,xx
export function formatRpValue(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Rp. 0,00';
  }

  const formatted = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

  return `Rp. ${formatted}`;
}
