import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-slider',
  template: `
    <div>
      <label class="text-sm font-medium mb-2 block" *ngIf="label">
        {{ label }}: {{ value }}{{ unit }}
      </label>
      <div class="relative flex items-center w-full">
        <input 
          type="range" 
          [min]="min" 
          [max]="max" 
          [value]="value" 
          (input)="onInput($event)"
          class="w-full h-4 bg-muted rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary"
        >
      </div>
    </div>
  `,
  standalone: true,
  imports: [CommonModule]
})
export class SliderComponent {
  @Input() min: number = 0;
  @Input() max: number = 100;
  @Input() value: number = 0;
  @Input() label: string = '';
  @Input() unit: string = '';
  @Output() valueChange = new EventEmitter<number>();
  
  onInput(event: any) {
    this.value = event.target.value;
    this.valueChange.emit(this.value);
  }
}