import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lib-ui-exchange-swap-button',
  standalone: true,
  imports: [CommonModule],
  template: '<button type="button" (click)="swap.emit()" [disabled]="disabled">Swap</button>',
})
export class ExchangeSwapButton {
  @Input() disabled = true;
  @Output() swap = new EventEmitter<void>();
}
