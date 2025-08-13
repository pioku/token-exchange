import { createReducer, on } from '@ngrx/store';
import { ExchangeState, initialExchangeState } from './exchange.models';
import * as ExchangeActions from './exchange.actions';

export const exchangeFeatureKey = 'exchange';

export const exchangeReducer = createReducer<ExchangeState>(
  initialExchangeState,

  on(ExchangeActions.setFromToken, (state, { token }) => ({
    ...state,
    fromToken: token,
    fromAmount: null,
    toAmount: null,
  })),

  on(ExchangeActions.setToToken, (state, { token }) => ({
    ...state,
    toToken: token,
    fromAmount: null,
    toAmount: null,
  })),

  on(ExchangeActions.swapTokens, (state) => ({
    ...state,
    fromToken: state.toToken,
    toToken: state.fromToken,
    fromAmount: null,
    toAmount: null,
  })),

  on(ExchangeActions.setFromAmount, (state, { amount }) => ({
    ...state,
    fromAmount: amount,
  })),

  on(ExchangeActions.setToAmount, (state, { amount }) => ({
    ...state,
    toAmount: amount,
  })),

  on(ExchangeActions.setPrice, (state, { price, timeStamp }) => ({
    ...state,
    price,
    lastUpdated: timeStamp,
  }))
);
