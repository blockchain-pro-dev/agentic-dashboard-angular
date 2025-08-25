import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'agentStatus' })
export class AgentStatusPipe implements PipeTransform {
  transform(value: string): string {
    switch (value) {
      case 'active': return '🟢 Active';
      case 'inactive': return '🔴 Inactive';
      default: return value;
    }
  }
}
