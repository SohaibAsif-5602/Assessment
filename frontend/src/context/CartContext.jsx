import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existing = state.find((i) => i.product.id === action.product.id);
            if (existing) {
                return state.map((i) =>
                    i.product.id === action.product.id
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            }
            return [...state, { product: action.product, quantity: 1 }];
        }
        case 'REMOVE_ITEM':
            return state.filter((i) => i.product.id !== action.productId);
        case 'UPDATE_QUANTITY':
            if (action.quantity < 1)
                return state.filter((i) => i.product.id !== action.productId);
            return state.map((i) =>
                i.product.id === action.productId
                    ? { ...i, quantity: action.quantity }
                    : i
            );
        case 'CLEAR_CART':
            return [];
        default:
            return state;
    }
}

export function CartProvider({ children }) {
    const [items, dispatch] = useReducer(cartReducer, []);

    const addItem    = (product) => dispatch({ type: 'ADD_ITEM', product });
    const removeItem = (productId) => dispatch({ type: 'REMOVE_ITEM', productId });
    const updateQty  = (productId, quantity) =>
        dispatch({ type: 'UPDATE_QUANTITY', productId, quantity });
    const clearCart  = () => dispatch({ type: 'CLEAR_CART' });

    const totalItems  = items.reduce((s, i) => s + i.quantity, 0);
    const totalAmount = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, totalItems, totalAmount }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
    return ctx;
}
