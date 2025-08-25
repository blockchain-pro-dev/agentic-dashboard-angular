import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AgentService } from '../../services/agent.service';
import { Agent } from '../../models/agent.model';
import { EditAgentDialogComponent } from '../edit-agent-dialog/edit-agent-dialog.component';

@Component({
  selector: 'app-agent-list',
  templateUrl: './agent-list.component.html',
  styleUrls: ['./agent-list.component.scss']
})
export class AgentListComponent implements OnInit {
  agents: Agent[] = [];

  constructor(private agentService: AgentService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadAgents();
  }

  loadAgents() {
    this.agentService.getAgents().subscribe((data) => (this.agents = data));
  }

  openEditDialog(agent: Agent) {
    const dialogRef = this.dialog.open(EditAgentDialogComponent, {
      width: '400px',
      data: { ...agent }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.agentService.updateAgent(result).subscribe(() => this.loadAgents());
      }
    });
  }
}
