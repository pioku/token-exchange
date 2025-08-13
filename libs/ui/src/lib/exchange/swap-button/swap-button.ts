import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-ui-exchange-swap-button',
  standalone: true,
  imports: [CommonModule],
  template: '<button type="button" (click)="swap.emit()">Swap</button>',
})
export class ExchangeSwapButton {
  @Output() swap = new EventEmitter<void>();
}
