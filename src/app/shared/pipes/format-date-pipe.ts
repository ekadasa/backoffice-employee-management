import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatDate',
})
export class FormatDatePipe implements PipeTransform {
  transform(value: string | Date | null | undefined, withTime = false): string {
    return formatDateValue(value, withTime);
  }
}

function toDate(value: string | Date): Date {
  if (value instanceof Date) {
    return value;
  }

  // string YYYY-MM-DD menjadi Date object
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }

  return new Date(value);
}

export function formatDateValue(value: string | Date | null | undefined, withTime = false ): string {
  if (!value) {
    return '-';
  }

  const date = toDate(value);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  const options: Intl.DateTimeFormatOptions = withTime
    ? {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }
    : { day: '2-digit', month: 'long', year: 'numeric' };

  return new Intl.DateTimeFormat('id-ID', options).format(date);
}
