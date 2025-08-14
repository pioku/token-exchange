import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ExchangeState } from './exchange.models';
import { exchangeFeatureKey } from './exchange.reducer';

export const selectExchangeState = createFeatureSelector<ExchangeState>(exchangeFeatureKey);

export const selectFromToken = createSelector(selectExchangeState, (s) => s.fromToken);
export const selectToToken = createSelector(selectExchangeState, (s) => s.toToken);
export const selectFromAmount = createSelector(selectExchangeState, (s) => s.fromAmount);
export const selectToAmount = createSelector(selectExchangeState, (s) => s.toAmount);
export const selectPrice = createSelector(selectExchangeState, (s) => s.price);
export const selectPriority = createSelector(selectExchangeState, (s) => s.priority);
export const selectLastUpdated = createSelector(selectExchangeState, (s) => s.lastUpdated);
export const selectCanSwap = createSelector(
  selectFromToken,
  selectToToken,
  selectFromAmount,
  (fromT, toT, fromA) => !!fromT && !!toT && fromT !== toT && fromA != null && fromA > 0
);
export const selectIsSubmitEnabled = createSelector(
  selectFromToken,
  selectToToken,
  selectFromAmount,
  selectToAmount,
  (fromT, toT, fromA, toA) =>
    !!fromT && !!toT && fromT !== toT && fromA != null && toA != null && fromA > 0 && toA > 0
);
export const selectSubmitLabel = createSelector(selectFromToken, (fromT) =>
  `Sell ${fromT ?? ''}`.trim()
);
