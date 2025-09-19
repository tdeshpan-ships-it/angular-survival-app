import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-accordion',
  template: `
    <div>
      <ng-content></ng-content>
    </div>
  `,
  standalone: true
})
export class AccordionComponent {}

@Component({
  selector: 'app-accordion-item',
  template: `
    <div class="border-b last:border-b-0">
      <ng-content></ng-content>
    </div>
  `,
  standalone: true
})
export class AccordionItemComponent {}

@Component({
  selector: 'app-accordion-trigger',
  template: `
    <div 
      (click)="toggle()"
      class="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
    >
      <ng-content></ng-content>
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="16" 
        height="16" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round" 
        class="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200"
        [class.rotate-180]="isOpen"
      >
        <path d="m6 9 6 6 6-6"/>
      </svg>
    </div>
  `,
  standalone: true
})
export class AccordionTriggerComponent {
  @Input() isOpen: boolean = false;
  
  toggle() {
    this.isOpen = !this.isOpen;
  }
}

@Component({
  selector: 'app-accordion-content',
  template: `
    <div 
      [class.hidden]="!isOpen"
      class="overflow-hidden text-sm transition-all duration-200"
      [style.maxHeight]="isOpen ? '1000px' : '0'"
    >
      <div class="pt-0 pb-4">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  standalone: true
})
export class AccordionContentComponent {
  @Input() isOpen: boolean = false;
}