import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-ui-exchange-submit-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button type="button" [disabled]="disabled" (click)="submitted.emit()">
      {{ label }}
    </button>
  `,
})
export class ExchangeSubmitButton {
  @Input() label = 'Sell';
  @Input() disabled = true;
  @Output() submitted = new EventEmitter<void>();
}
