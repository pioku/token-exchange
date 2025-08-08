import { ActionReducerMap } from '@ngrx/store';
import { AppState } from './app.state';
import { exchangeReducer, exchangeFeatureKey, ExchangeState } from '@punks/exchange-store';

export interface State extends AppState {
  [exchangeFeatureKey]: ExchangeState;
}

export const reducers: ActionReducerMap<State> = {
  [exchangeFeatureKey]: exchangeReducer,
};
