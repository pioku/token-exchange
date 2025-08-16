import { exchangeFeatureKey, ExchangeState } from '@punks/exchange-store';

export interface AppState {
  [exchangeFeatureKey]: ExchangeState;
}
