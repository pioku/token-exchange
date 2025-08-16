import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-ui-exchange-submit-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button type="button" [disabled]="disabled()" (click)="submitted.emit()">
      {{ label() }}
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExchangeSubmitButton {
  label = input<string>('Sell');
  disabled = input<boolean>(true);
  submitted = output<void>();
}
