import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Agent } from '../../models/agent.model';
import { customStatusValidator } from '../../validators/status.validator';

@Component({
  selector: 'app-agent-form',
  templateUrl: './agent-form.component.html',
  styleUrls: ['./agent-form.component.scss']
})
export class AgentFormComponent implements OnInit {
  @Input() agent: Agent | null = null;
  @Output() save = new EventEmitter<Agent>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [this.agent?.name || '', [Validators.required, Validators.minLength(3)]],
      status: [this.agent?.status || 'inactive', [Validators.required, customStatusValidator()]],
      details: this.fb.group({
        origin: [this.agent?.details?.origin || '', Validators.maxLength(30)],
        version: [this.agent?.details?.version || '', Validators.pattern(/^v\\d+\\.\\d+$/)]
      })
    });
  }

  onSubmit() {
    if (this.form.valid) {
      const updated: Agent = { ...this.agent, ...this.form.value };
      this.save.emit(updated);
    }
  }
}
