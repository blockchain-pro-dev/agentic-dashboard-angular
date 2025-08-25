import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Agent } from '../models/agent.model';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AgentStateService {
  private _agents$ = new BehaviorSubject<Agent[]>([]);
  agents$: Observable<Agent[]> = this._agents$.asObservable();

  constructor() {
    this._agents$.next([
      { id: '1', name: 'AlphaBot', status: 'active', createdAt: '2025-04-12' },
      { id: '2', name: 'BetaBot', status: 'inactive', createdAt: '2025-04-11' }
    ]);
  }

  updateAgent(agent: Agent) {
    const updated = this._agents$.value.map((a) => (a.id === agent.id ? agent : a));
    this._agents$.next(updated);
  }

  getAgentById(id: string): Observable<Agent | undefined> {
    return this.agents$.pipe(map((agents) => agents.find((a) => a.id === id)));
  }
}
