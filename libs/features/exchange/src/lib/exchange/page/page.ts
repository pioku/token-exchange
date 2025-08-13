import {
  selectFromAmount,
  selectFromToken,
  setFromAmount,
  setFromToken,
} from '@punks/exchange-store';
import { Store } from '@ngrx/store';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AmountInput, TokenSelect } from '@punks/ui';

@Component({
  standalone: true,
  selector: 'lib-features-exchange-page',
  imports: [CommonModule, AmountInput, TokenSelect],
  template: `
    <section style="padding:16px">
      <lib-ui-token-select
        label="From"
        [token]="fromToken$ | async"
        [options]="tokenOptions"
        (tokenChange)="onFromToken($event)"
      />
      <lib-ui-amount-input
        label="Amount"
        [value]="fromAmount$ | async"
        (valueChange)="onFromAmount($event)"
      />
    </section>
  `,
})
export class ExchangePage {
  private store = inject(Store);
  tokenOptions = ['ETH', 'BTC', 'USDT'];

  fromToken$ = this.store.select(selectFromToken);
  fromAmount$ = this.store.select(selectFromAmount);

  onFromToken(token: string) {
    this.store.dispatch(setFromToken({ token }));
  }
  onFromAmount(amount: number | null) {
    this.store.dispatch(setFromAmount({ amount: Number(amount ?? 0) }));
  }
}
