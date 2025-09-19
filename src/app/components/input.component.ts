import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-input',
  template: `
    <div>
      <label class="text-sm font-medium mb-2 block" *ngIf="label">
        {{ label }}
      </label>
      <input 
        [type]="type" 
        [placeholder]="placeholder" 
        [value]="value" 
        (input)="onInput($event)"
        class="border-input data-[placeholder]:text-muted-foreground flex w-full items-center justify-between gap-2 rounded-md border bg-input-background px-3 py-2 text-sm whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 w-full"
      >
    </div>
  `,
  standalone: true,
  imports: [CommonModule]
})
export class InputComponent {
  @Input() type: string = 'text';
  @Input() placeholder: string = '';
  @Input() label: string = '';
  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();
  
  onInput(event: any) {
    this.value = event.target.value;
    this.valueChange.emit(this.value);
  }
}