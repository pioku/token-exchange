import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'lib-ui-token-select',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label>
      <span>{{ label() }}</span>
      <select [value]="token()" (change)="onTokenChange($event)">
        <option [value]="''" [selected]="token() === null" disabled>Wybierz token</option>
        @for (opt of options(); track opt) {
        <option [value]="opt">{{ opt }}</option>
        }
      </select>
    </label>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TokenSelect {
  label = input<string>('');
  token = input<string | null>(null);
  options = input<string[]>([]);
  tokenChange = output<string>();

  onTokenChange(event: Event): void {
    const v = (event.target as HTMLSelectElement).value;
    this.tokenChange.emit(v);
  }
}
