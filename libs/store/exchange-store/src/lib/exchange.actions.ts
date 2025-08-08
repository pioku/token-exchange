import { createAction, props } from '@ngrx/store';

export const setFromToken = createAction('[Exchange] Set From Token', props<{ token: string }>());
export const setToToken = createAction('[Exchange] Set To Token', props<{ token: string }>());
export const swapTokens = createAction('[Exchange] Swap Tokens');
