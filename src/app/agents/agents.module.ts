import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { AgentListComponent } from './components/agent-list/agent-list.component';
import { EditAgentDialogComponent } from './components/edit-agent-dialog/edit-agent-dialog.component';
import { AgentDetailComponent } from './components/agent-detail/agent-detail.component';
import { AgentsRoutingModule } from './agents-routing.module';

@NgModule({
  declarations: [
    AgentListComponent,
    EditAgentDialogComponent,
    AgentDetailComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatTableModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    AgentsRoutingModule
  ]
})
export class AgentsModule {}
