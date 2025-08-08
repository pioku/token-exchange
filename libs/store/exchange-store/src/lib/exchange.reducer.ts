import { createReducer } from '@ngrx/store';
import { ExchangeState, initialExchangeState } from './exchange.models';

export const exchangeFeatureKey = 'exchange';

export const exchangeReducer = createReducer<ExchangeState>(initialExchangeState);
