import {
  selectCanSwap,
  selectFromAmount,
  selectFromToken,
  selectIsSubmitEnabled,
  selectSubmitLabel,
  selectToAmount,
  selectToToken,
  setFromAmount,
  setFromToken,
  setToAmount,
  setToToken,
  swapTokens,
} from '@punks/exchange-store';
import { Store } from '@ngrx/store';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AmountInput, ExchangeSwapButton, ExchangeSubmitButton, TokenSelect } from '@punks/ui';
import { take } from 'rxjs';
import { AppState } from '@punks/app-store';

@Component({
  standalone: true,
  selector: 'lib-features-exchange-page',
  imports: [CommonModule, AmountInput, TokenSelect, ExchangeSwapButton, ExchangeSubmitButton],
  templateUrl: './page.html',
})
export class ExchangePage {
  private store = inject(Store);
  tokenOptions = ['ETH', 'BTC', 'USDT'];

  fromToken$ = this.store.select(selectFromToken);
  fromAmount$ = this.store.select(selectFromAmount);
  toToken$ = this.store.select(selectToToken);
  toAmount$ = this.store.select(selectToAmount);
  isSubmitEnabled$ = this.store.select(selectIsSubmitEnabled);
  submitLabel$ = this.store.select(selectSubmitLabel);
  canSwap$ = this.store.select(selectCanSwap);

  onFromToken(token: string) {
    this.store.dispatch(setFromToken({ token }));
  }

  onFromAmount(amount: number | null) {
    this.store.dispatch(setFromAmount({ amount: Number(amount ?? 0) }));
  }

  onToToken(token: string) {
    this.store.dispatch(setToToken({ token }));
  }

  onToAmount(amount: number | null) {
    this.store.dispatch(setToAmount({ amount: Number(amount ?? 0) }));
  }

  onTokensSwap() {
    this.store.dispatch(swapTokens());
  }

  onSubmit() {
    this.store
      .select((s: AppState) => s.exchange)
      .pipe(take(1))
      .subscribe((s) => {
        alert(`Exchanged ${s.fromAmount} ${s.fromToken} → ${s.toAmount} ${s.toToken}`);
      });
  }
}
