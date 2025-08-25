import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface AgentData {
  id?: string;
  name: string;
  status: 'active' | 'inactive';
}

@Component({
  selector: 'app-edit-agent-dialog',
  templateUrl: './edit-agent-dialog.component.html',
  styleUrls: ['./edit-agent-dialog.component.scss']
})
export class EditAgentDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<EditAgentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AgentData
  ) {}

  onSave(): void {
    this.dialogRef.close(this.data);
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
