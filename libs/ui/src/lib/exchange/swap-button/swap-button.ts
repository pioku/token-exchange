import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-ui-exchange-swap-button',
  standalone: true,
  imports: [CommonModule],
  template: '<button type="button" (click)="swap.emit()" [disabled]="disabled()">Swap</button>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExchangeSwapButton {
  disabled = input<boolean>(true);
  swap = output<void>();
}
