import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-agent-metric-card',
  template: `
    <mat-card class="metric-card">
      <h3>{{ title }}</h3>
      <p class="value">{{ value }}</p>
    </mat-card>
  `,
  styleUrls: ['./agent-metric-card.component.scss']
})
export class AgentMetricCardComponent {
  @Input() title!: string;
  @Input() value!: string | number;
}
