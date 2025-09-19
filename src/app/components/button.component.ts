import { Component } from '@angular/core';

@Component({
  selector: 'app-button',
  template: `
    <button
      [attr.type]="type"
      [class]="className"
      [disabled]="disabled"
      class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2"
    >
      <ng-content></ng-content>
    </button>
  `
})
export class ButtonComponent {
  type: string = 'button';
  className: string = '';
  disabled: boolean = false;
}