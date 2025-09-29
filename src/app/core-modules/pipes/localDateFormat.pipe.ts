import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'localDateFormat' })
export class LocalDateFormatPipe implements PipeTransform {
    transform(value: string|null): string {
        if (!value) return '';

        const [datePart, timePart] = value.split('T');
        if (!datePart || !timePart) return value;

        const [year, month, day] = datePart.split('-').map(Number);
        let [hour, minute] = timePart.split(':').map(Number);

        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        const ampm = hour >= 12 ? 'PM' : 'AM';
        hour = hour % 12;
        hour = hour ? hour : 12;

        return `${day} ${months[month - 1]}, ${year}, ${hour}:${minute.toString().padStart(2, '0')} ${ampm}`;
    }

}
