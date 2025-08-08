export interface ExchangeState {
  fromToken: string | null;
  toToken: string | null;
}

export const initialExchangeState: ExchangeState = {
  fromToken: null,
  toToken: null,
};
