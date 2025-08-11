import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ExchangeState } from './exchange.models';
import { exchangeFeatureKey } from './exchange.reducer';

export const selectExchangeState = createFeatureSelector<ExchangeState>(exchangeFeatureKey);

export const selectFromToken = createSelector(selectExchangeState, (s) => s.fromToken);
export const selectToToken = createSelector(selectExchangeState, (s) => s.toToken);
export const selectFromAmount = createSelector(selectExchangeState, (s) => s.fromAmount);
export const selectToAmount = createSelector(selectExchangeState, (s) => s.toAmount);
