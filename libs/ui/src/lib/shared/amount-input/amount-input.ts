import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'lib-ui-amount-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label>
      <span>{{ label() }}</span>
      <input
        type="number"
        [value]="value() ?? ''"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        (input)="onInput($event)"
      />
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AmountInput {
  label = input<string>('');
  value = input<number | null>(null);
  placeholder = input<string>('0.0');
  disabled = input<boolean>(false);
  valueChange = output<number | null>();

  onInput(e: Event) {
    const v = (e.target as HTMLInputElement).value;
    this.valueChange.emit(v === '' ? null : Number(v));
  }
}
