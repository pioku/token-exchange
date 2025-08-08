import { createReducer, on } from '@ngrx/store';
import { ExchangeState, initialExchangeState } from './exchange.models';
import * as ExchangeActions from './exchange.actions';

export const exchangeFeatureKey = 'exchange';

export const exchangeReducer = createReducer<ExchangeState>(
  initialExchangeState,

  on(ExchangeActions.setFromToken, (state, { token }) => ({
    ...state,
    fromToken: token,
  })),

  on(ExchangeActions.setToToken, (state, { token }) => ({
    ...state,
    toToken: token,
  })),

  on(ExchangeActions.swapTokens, (state) => ({
    ...state,
    fromToken: state.toToken,
    toToken: state.fromToken,
  }))
);
