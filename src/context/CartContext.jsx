import React, { createContext, useReducer, useContext, useMemo } from 'react';
import PropTypes from 'prop-types';

const CartStateContext = createContext();
const CartDispatchContext = createContext();

const initialState = {
  items: []
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(i => i.id !== action.payload)
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id
            ? { ...i, quantity: action.payload.quantity }
            : i
        )
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const valueState = useMemo(() => state, [state]);
  const valueDispatch = useMemo(() => dispatch, [dispatch]);
  return (
    <CartStateContext.Provider value={valueState}>
      <CartDispatchContext.Provider value={valueDispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

CartProvider.propTypes = {
  children: PropTypes.node
};

export function useCart() {
  const state = useContext(CartStateContext);
  if (state === undefined) {
    throw new Error('useCart must be used within CartProvider');
  }
  return state;
}

export function useCartDispatch() {
  const dispatch = useContext(CartDispatchContext);
  if (dispatch === undefined) {
    throw new Error('useCartDispatch must be used within CartProvider');
  }
  return dispatch;
}
