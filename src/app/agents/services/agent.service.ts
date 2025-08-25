import { Injectable } from '@angular/core';
import { Agent } from '../models/agent.model';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AgentService {
  private agents: Agent[] = [
    { id: '1', name: 'AlphaBot', status: 'active', createdAt: '2025-04-10' },
    { id: '2', name: 'BetaBot', status: 'inactive', createdAt: '2025-04-09' },
  ];

  getAgents(): Observable<Agent[]> {
    return of(this.agents);
  }

  updateAgent(updated: Agent): Observable<Agent> {
    this.agents = this.agents.map(agent =>
      agent.id === updated.id ? { ...updated } : agent
    );
    return of(updated);
  }
}
