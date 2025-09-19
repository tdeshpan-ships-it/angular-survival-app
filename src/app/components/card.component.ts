import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <div class="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border">
      <ng-content></ng-content>
    </div>
  `,
  standalone: true
})
export class CardComponent {}

@Component({
  selector: 'app-card-header',
  template: `
    <div class="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6">
      <ng-content></ng-content>
    </div>
  `,
  standalone: true
})
export class CardHeaderComponent {}

@Component({
  selector: 'app-card-title',
  template: `
    <h4 class="leading-none">
      <ng-content></ng-content>
    </h4>
  `,
  standalone: true
})
export class CardTitleComponent {}

@Component({
  selector: 'app-card-description',
  template: `
    <p class="text-muted-foreground">
      <ng-content></ng-content>
    </p>
  `,
  standalone: true
})
export class CardDescriptionComponent {}

@Component({
  selector: 'app-card-content',
  template: `
    <div class="px-6 [&:last-child]:pb-6">
      <ng-content></ng-content>
    </div>
  `,
  standalone: true
})
export class CardContentComponent {}