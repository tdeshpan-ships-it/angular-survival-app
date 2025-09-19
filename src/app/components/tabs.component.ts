import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-tabs',
  template: `
    <div class="flex flex-col gap-2">
      <ng-content></ng-content>
    </div>
  `,
  standalone: true
})
export class TabsComponent {
  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();
  
  onSelect(value: string) {
    this.value = value;
    this.valueChange.emit(value);
  }
}

@Component({
  selector: 'app-tabs-list',
  template: `
    <div class="bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-xl p-[3px] flex">
      <ng-content></ng-content>
    </div>
  `,
  standalone: true
})
export class TabsListComponent {}

@Component({
  selector: 'app-tabs-trigger',
  template: `
    <button
      (click)="onSelect()"
      [class]="active ? 'bg-card dark:text-foreground dark:border-input dark:bg-input/30' : 'text-muted-foreground'"
      class="data-[state=active]:bg-card dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
    >
      <ng-content></ng-content>
    </button>
  `,
  standalone: true
})
export class TabsTriggerComponent {
  @Input() value: string = '';
  @Input() active: boolean = false;
  @Output() select = new EventEmitter<void>();
  
  onSelect() {
    this.select.emit();
  }
}

@Component({
  selector: 'app-tabs-content',
  template: `
    <div class="flex-1 outline-none" [class.hidden]="!active">
      <ng-content></ng-content>
    </div>
  `,
  standalone: true
})
export class TabsContentComponent {
  @Input() value: string = '';
  @Input() active: boolean = false;
}