import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SelectOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-select',
  template: `
    <div>
      <label class="text-sm font-medium mb-2 block" *ngIf="label">
        {{ label }}
      </label>
      <select 
        [value]="value" 
        (change)="onChange($event)"
        class="border-input data-[placeholder]:text-muted-foreground flex w-full items-center justify-between gap-2 rounded-md border bg-input-background px-3 py-2 text-sm whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 w-full"
      >
        <option value="">{{ placeholder }}</option>
        <option *ngFor="let option of options" [value]="option.value">
          {{ option.label }}
        </option>
      </select>
    </div>
  `,
  standalone: true,
  imports: [CommonModule]
})
export class SelectComponent {
  @Input() value: string = '';
  @Input() label: string = '';
  @Input() placeholder: string = 'Select an option';
  @Input() options: SelectOption[] = [];
  @Output() valueChange = new EventEmitter<string>();
  
  onChange(event: any) {
    this.value = event.target.value;
    this.valueChange.emit(this.value);
  }
}