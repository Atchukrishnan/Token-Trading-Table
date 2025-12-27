import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token, SortConfig, TokenFilters } from "@/types";

interface PriceUpdate {
  price: number;
  change: number;
}

interface TokenState {
  tokens: Token[];
  filters: TokenFilters;
  sortConfig: SortConfig;
  selectedToken: Token | null;
  priceUpdates: Record<string, PriceUpdate>;
}

const initialState: TokenState = {
  tokens: [],
  filters: {},
  sortConfig: {
    field: "time",
    direction: "asc",
  },
  selectedToken: null,
  priceUpdates: {},
};

const tokenSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
    },
    updatePrices: (
      state,
      action: PayloadAction<Record<string, PriceUpdate>>
    ) => {
      state.priceUpdates = action.payload;
      // Update token prices
      state.tokens = state.tokens.map((token) => {
        const update = action.payload[token.id];
        if (update) {
          return {
            ...token,
            price: update.price,
            priceChange: {
              ...token.priceChange,
              change1m:
                token.priceChange.change1m !== undefined
                  ? update.change
                  : token.priceChange.change1m,
            },
          };
        }
        return token;
      });
    },
    setFilters: (state, action: PayloadAction<TokenFilters>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSortConfig: (state, action: PayloadAction<SortConfig>) => {
      state.sortConfig = action.payload;
    },
    setSelectedToken: (state, action: PayloadAction<Token | null>) => {
      state.selectedToken = action.payload;
    },
  },
});

export const {
  setTokens,
  updatePrices,
  setFilters,
  setSortConfig,
  setSelectedToken,
} = tokenSlice.actions;

export default tokenSlice.reducer;

