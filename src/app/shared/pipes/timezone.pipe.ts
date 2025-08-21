import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timezone',
  standalone: true
})
export class TimezonePipe implements PipeTransform {
  transform(
    value: Date | string | number,
    targetTimezone: string = 'local',
    format?: string
  ): string {
    if (!value) {
      return '';
    }

    let date: Date;
    
    // Convert input to Date object
    if (typeof value === 'string') {
      date = new Date(value);
    } else if (typeof value === 'number') {
      date = new Date(value);
    } else {
      date = new Date(value);
    }

    // If target timezone is 'local', use the user's local timezone
    if (targetTimezone === 'local') {
      targetTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    }

    try {
      // Format the date according to the specified format
      if (format) {
        return this.formatDate(date, format, targetTimezone);
      }

      // Default format: show date and time with timezone
      return date.toLocaleString('en-US', {
        timeZone: targetTimezone,
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short'
      });
    } catch (error) {
      console.error('Error formatting date with timezone:', error);
      return date.toString();
    }
  }

  private formatDate(date: Date, format: string, timezone: string): string {
    const options: Intl.DateTimeFormatOptions = {
      timeZone: timezone
    };
    
    switch (format) {
      case 'date':
        options.year = 'numeric';
        options.month = 'short';
        options.day = 'numeric';
        break;
      case 'time':
        options.hour = '2-digit';
        options.minute = '2-digit';
        break;
      case 'datetime':
        options.year = 'numeric';
        options.month = 'short';
        options.day = 'numeric';
        options.hour = '2-digit';
        options.minute = '2-digit';
        break;
      case 'full':
        options.year = 'numeric';
        options.month = 'short';
        options.day = 'numeric';
        options.hour = '2-digit';
        options.minute = '2-digit';
        options.timeZoneName = 'short';
        break;
      case 'short':
        options.month = 'short';
        options.day = 'numeric';
        options.hour = '2-digit';
        options.minute = '2-digit';
        break;
      case 'month':
        options.month = 'long';
        options.year = 'numeric';
        break;
      case 'day':
        options.weekday = 'long';
        options.month = 'short';
        options.day = 'numeric';
        break;
      default:
        // Custom format parsing
        if (format.includes('date')) {
          options.year = 'numeric';
          options.month = 'short';
          options.day = 'numeric';
        }
        if (format.includes('time')) {
          options.hour = '2-digit';
          options.minute = '2-digit';
        }
        if (format.includes('timezone')) {
          options.timeZoneName = 'short';
        }
    }
    
    return date.toLocaleString('en-US', options);
  }
}
