import { createReducer, on } from '@ngrx/store';
import { ExchangeState, initialExchangeState } from './exchange.models';
import * as ExchangeActions from './exchange.actions';

export const exchangeFeatureKey = 'exchange';

export const exchangeReducer = createReducer<ExchangeState>(
  initialExchangeState,

  on(ExchangeActions.setFromToken, (s, { token }) => ({
    ...s,
    fromToken: token,
    fromAmount: null,
    toAmount: null,
  })),

  on(ExchangeActions.setToToken, (s, { token }) => ({
    ...s,
    toToken: token,
    fromAmount: null,
    toAmount: null,
  })),

  on(ExchangeActions.swapTokens, (s) => ({
    ...s,
    fromToken: s.toToken,
    toToken: s.fromToken,
    fromAmount: s.toAmount,
    toAmount: s.fromAmount,
    priority: s.priority === 'from' ? 'to' : 'from',
  })),

  on(ExchangeActions.setFromAmount, (s, { amount }) => ({
    ...s,
    fromAmount: amount,
    toAmount: amount == null ? null : +(amount * s.price).toFixed(8),
    priority: 'from',
  })),

  on(ExchangeActions.setToAmount, (s, { amount }) => ({
    ...s,
    toAmount: amount,
    fromAmount: amount == null || s.price === 0 ? null : +(amount / s.price).toFixed(8),
    priority: 'to',
  })),

  on(ExchangeActions.setPrice, (s, { price, timeStamp }) =>
    s.priority === 'from'
      ? {
          ...s,
          price,
          toAmount: s.fromAmount == null ? null : +(s.fromAmount * price).toFixed(8),
          lastUpdated: timeStamp,
        }
      : {
          ...s,
          price,
          fromAmount: s.toAmount == null || price === 0 ? null : +(s.toAmount / price).toFixed(8),
          lastUpdated: timeStamp,
        }
  )
);
