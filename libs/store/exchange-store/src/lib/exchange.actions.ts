import { createAction, props } from '@ngrx/store';

export const setFromToken = createAction('[Exchange] Set From Token', props<{ token: string }>());
export const setToToken = createAction('[Exchange] Set To Token', props<{ token: string }>());
export const swapTokens = createAction('[Exchange] Swap Tokens');
export const setFromAmount = createAction(
  '[Exchange] Set From Amount',
  props<{ amount: number }>()
);
export const setToAmount = createAction('[Exchange] Set To Amount', props<{ amount: number }>());
export const setPrice = createAction(
  '[Exchange] Set Price',
  props<{ price: number; timeStamp: number }>()
);
