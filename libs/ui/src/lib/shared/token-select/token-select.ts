import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'lib-ui-token-select',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label>
      <span>{{ label }}</span>
      <select [value]="token ?? ''" (change)="onTokenChange($event)">
        <option value="" disabled>Wybierz token</option>
        <option *ngFor="let t of options" [value]="t">{{ t }}</option>
      </select>
    </label>
  `,
})
export class TokenSelect {
  @Input() label = '';
  @Input() token: string | null = null;
  @Input() options: string[] = [];
  @Output() tokenChange = new EventEmitter<string>();

  onTokenChange(event: Event): void {
    const select = event.target as HTMLSelectElement | null;
    if (select && select.value !== undefined) {
      this.tokenChange.emit(select.value);
    }
  }
}
