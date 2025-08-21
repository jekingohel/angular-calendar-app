import { Component } from '@angular/core';
import { TimezonePipe } from './timezone.pipe';

@Component({
  selector: 'app-timezone-demo',
  standalone: true,
  imports: [TimezonePipe],
  template: `
    <div class="timezone-demo">
      <h3>Timezone Pipe Demo</h3>
      
      <div class="demo-section">
        <h4>Current Date/Time in Different Timezones</h4>
        <p><strong>Original:</strong> {{ currentDate | date:'full' }}</p>
        <p><strong>New York:</strong> {{ currentDate | timezone:'America/New_York':'full' }}</p>
        <p><strong>London:</strong> {{ currentDate | timezone:'Europe/London':'full' }}</p>
        <p><strong>Tokyo:</strong> {{ currentDate | timezone:'Asia/Tokyo':'full' }}</p>
        <p><strong>Sydney:</strong> {{ currentDate | timezone:'Australia/Sydney':'full' }}</p>
      </div>

      <div class="demo-section">
        <h4>Different Formats</h4>
        <p><strong>Date only:</strong> {{ currentDate | timezone:'America/New_York':'date' }}</p>
        <p><strong>Time only:</strong> {{ currentDate | timezone:'America/New_York':'time' }}</p>
        <p><strong>Short format:</strong> {{ currentDate | timezone:'America/New_York':'short' }}</p>
        <p><strong>Month only:</strong> {{ currentDate | timezone:'America/New_York':'month' }}</p>
      </div>

      <div class="demo-section">
        <h4>Appointment Times</h4>
        <div *ngFor="let appointment of appointments">
          <p>
            <strong>{{ appointment.title }}</strong><br>
            <span>Local: {{ appointment.date | timezone:'local':'datetime' }}</span><br>
            <span>NY: {{ appointment.date | timezone:'America/New_York':'datetime' }}</span><br>
            <span>London: {{ appointment.date | timezone:'Europe/London':'datetime' }}</span>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .timezone-demo {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .demo-section {
      margin: 20px 0;
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 5px;
    }
    
    .demo-section h4 {
      margin-top: 0;
      color: #333;
    }
    
    p {
      margin: 8px 0;
      line-height: 1.4;
    }
    
    strong {
      color: #2196F3;
    }
  `]
})
export class TimezoneDemoComponent {
  currentDate = new Date();
  
  appointments = [
    {
      title: 'Team Meeting',
      date: new Date(2024, 0, 15, 14, 0, 0) // 2 PM
    },
    {
      title: 'Client Call',
      date: new Date(2024, 0, 15, 9, 30, 0) // 9:30 AM
    },
    {
      title: 'Lunch Break',
      date: new Date(2024, 0, 15, 12, 0, 0) // 12 PM
    }
  ];
}
