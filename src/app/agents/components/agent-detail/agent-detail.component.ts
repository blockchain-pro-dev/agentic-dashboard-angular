import { Component, Input } from '@angular/core';
import { Agent } from '../../models/agent.model';

@Component({
  selector: 'app-agent-detail',
  templateUrl: './agent-detail.component.html',
  styleUrls: ['./agent-detail.component.scss']
})
export class AgentDetailComponent {
  @Input() agent!: Agent;
}
