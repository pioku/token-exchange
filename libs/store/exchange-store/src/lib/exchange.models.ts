export type Priority = 'from' | 'to';

export interface ExchangeState {
  fromToken: string | null;
  toToken: string | null;
  fromAmount: number | null;
  toAmount: number | null;
  price: number;
  priority: Priority;
  lastUpdated: number | null;
}

export const initialExchangeState: ExchangeState = {
  fromToken: null,
  toToken: null,
  fromAmount: null,
  toAmount: null,
  price: 0,
  priority: 'from',
  lastUpdated: null,
};
