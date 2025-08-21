# Timezone Pipe

A custom Angular pipe for converting and formatting dates across different timezones.

## Features

- Convert dates between different timezones
- Multiple format options (date, time, datetime, full, short, month, day)
- Support for common timezone identifiers
- Fallback to local timezone if conversion fails
- Standalone pipe (Angular 14+)

## Usage

### Basic Usage

```html
<!-- Convert to specific timezone -->
{{ date | timezone:'America/New_York' }}

<!-- Convert with specific format -->
{{ date | timezone:'Europe/London':'full' }}

<!-- Use local timezone -->
{{ date | timezone:'local':'datetime' }}
```

### Parameters

1. **targetTimezone** (string, optional): The target timezone. Defaults to 'local'
   - Use 'local' for user's local timezone
   - Use IANA timezone identifiers (e.g., 'America/New_York', 'Europe/London')

2. **format** (string, optional): The output format. Available formats:
   - `'date'` - Date only (e.g., "Jan 15, 2024")
   - `'time'` - Time only (e.g., "2:30 PM")
   - `'datetime'` - Date and time (e.g., "Jan 15, 2024, 2:30 PM")
   - `'full'` - Full format with timezone (e.g., "Jan 15, 2024, 2:30 PM EST")
   - `'short'` - Short format (e.g., "Jan 15, 2:30 PM")
   - `'month'` - Month and year (e.g., "January 2024")
   - `'day'` - Day of week and date (e.g., "Monday, Jan 15")

### Examples

```html
<!-- Current date in different timezones -->
<p>New York: {{ currentDate | timezone:'America/New_York':'full' }}</p>
<p>London: {{ currentDate | timezone:'Europe/London':'full' }}</p>
<p>Tokyo: {{ currentDate | timezone:'Asia/Tokyo':'full' }}</p>

<!-- Appointment times -->
<div *ngFor="let appointment of appointments">
  <h4>{{ appointment.title }}</h4>
  <p>Local: {{ appointment.date | timezone:'local':'datetime' }}</p>
  <p>NY: {{ appointment.date | timezone:'America/New_York':'datetime' }}</p>
  <p>London: {{ appointment.date | timezone:'Europe/London':'datetime' }}</p>
</div>

<!-- Different formats for the same date -->
<p>Date only: {{ date | timezone:'America/New_York':'date' }}</p>
<p>Time only: {{ date | timezone:'America/New_York':'time' }}</p>
<p>Short: {{ date | timezone:'America/New_York':'short' }}</p>
```

## Supported Timezones

Common IANA timezone identifiers:

- **Americas**: `America/New_York`, `America/Chicago`, `America/Denver`, `America/Los_Angeles`
- **Europe**: `Europe/London`, `Europe/Paris`, `Europe/Berlin`, `Europe/Moscow`
- **Asia**: `Asia/Tokyo`, `Asia/Shanghai`, `Asia/Dubai`, `Asia/Kolkata`
- **Australia**: `Australia/Sydney`, `Australia/Melbourne`
- **UTC**: `UTC`

## Integration with Calendar Component

The timezone pipe is integrated into the calendar component with:

1. **Timezone Selector**: Dropdown to choose the display timezone
2. **Dynamic Updates**: Calendar view updates when timezone changes
3. **Appointment Display**: All appointment times are displayed in the selected timezone

### Calendar Integration Example

```typescript
// In calendar component
currentTimezone: string = Intl.DateTimeFormat().resolvedOptions().timeZone;
availableTimezones: string[] = [
  'America/New_York',
  'America/Chicago', 
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Asia/Tokyo',
  'Australia/Sydney',
  'UTC'
];

changeTimezone(timezone: string): void {
  this.currentTimezone = timezone;
  this.generateView(this.currentView, this.viewDate);
}
```

```html
<!-- In calendar template -->
<mat-form-field appearance="outline" class="timezone-selector">
  <mat-label>Timezone</mat-label>
  <mat-select [(value)]="currentTimezone" (selectionChange)="changeTimezone($event.value)">
    <mat-option *ngFor="let timezone of availableTimezones" [value]="timezone">
      {{ timezone.replace('_', ' ').replace('/', ' - ') }}
    </mat-option>
  </mat-select>
</mat-form-field>

<!-- Display dates in selected timezone -->
<h2>{{ viewDate | timezone:currentTimezone:'month' }}</h2>
```

## Error Handling

The pipe includes error handling for:
- Invalid timezone identifiers
- Invalid date inputs
- Browser compatibility issues

If an error occurs, the pipe falls back to displaying the original date as a string.

## Browser Compatibility

This pipe uses the `Intl.DateTimeFormat` API which is supported in all modern browsers. For older browsers, consider using a polyfill like `@formatjs/intl-datetimeformat`.

## Dependencies

- Angular 14+ (for standalone pipes)
- No external dependencies required
