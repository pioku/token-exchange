export interface ExchangeState {
  fromToken: string | null;
  toToken: string | null;
  fromAmount: number | null;
  toAmount: number | null;
  price: number;
  lastUpdated: number | null;
}

export const initialExchangeState: ExchangeState = {
  fromToken: null,
  toToken: null,
  fromAmount: null,
  toAmount: null,
  price: 0,
  lastUpdated: null,
};
