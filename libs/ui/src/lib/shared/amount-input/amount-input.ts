import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'lib-ui-amount-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label>
      <span>{{ label }}</span>
      <input
        type="number"
        [value]="value ?? ''"
        [placeholder]="placeholder"
        [disabled]="disabled"
        (input)="onInput($event)"
      />
    </label>
  `,
})
export class AmountInput {
  @Input() label = '';
  @Input() value: number | null = null;
  @Input() placeholder = '0.0';
  @Input() disabled = false;

  @Output() valueChange = new EventEmitter<number | null>();

  onInput(e: Event) {
    const v = (e.target as HTMLInputElement).value;
    this.valueChange.emit(v === '' ? null : Number(v));
  }
}
