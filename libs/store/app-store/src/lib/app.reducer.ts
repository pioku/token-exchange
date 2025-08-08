import { ExchangeState, exchangeFeatureKey, exchangeReducer } from '@punks/exchange-store';
import { ActionReducerMap } from '@ngrx/store';
import { AppState } from './app.state';

export interface State extends AppState {
  [exchangeFeatureKey]: ExchangeState;
}

export const reducers: ActionReducerMap<State> = { [exchangeFeatureKey]: exchangeReducer };
