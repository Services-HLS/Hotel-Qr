import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { CartItem, Order, OrderStatus, MenuItem } from '@/types';
import { menuItems as initialMenuItems } from '@/data/menuItems';

interface AppState {
  cart: CartItem[];
  orders: Order[];
  menuItems: MenuItem[];
  currentRoomNumber: string;
  guestName: string;
  contactNumber: string;
  activeOrder: Order | null;
}

type AppAction =
  | { type: 'ADD_TO_CART'; payload: { menuItem: MenuItem; quantity: number; specialInstructions?: string } }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { itemId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_GUEST_DETAILS'; payload: { roomNumber: string; name: string; mobile: string } }
  | { type: 'SET_ROOM_NUMBER'; payload: string }
  | { type: 'PLACE_ORDER'; payload: { specialRequests?: string } }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { orderId: string; status: OrderStatus } }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'SET_ACTIVE_ORDER'; payload: Order | null }
  | { type: 'UPDATE_MENU_ITEM'; payload: MenuItem }
  | { type: 'ADD_MENU_ITEM'; payload: MenuItem }
  | { type: 'DELETE_MENU_ITEM'; payload: string }
  | { type: 'TOGGLE_ITEM_AVAILABILITY'; payload: string }
  | { type: 'LOAD_STATE'; payload: Partial<AppState> };

const initialState: AppState = {
  cart: [],
  orders: [],
  menuItems: initialMenuItems,
  currentRoomNumber: '',
  guestName: '',
  contactNumber: '',
  activeOrder: null,
};

function generateOrderId(): string {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}

function appReducer(state: AppState, action: AppAction): AppState {
  let newState = state;

  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIndex = state.cart.findIndex(
        (item) => item.menuItem.id === action.payload.menuItem.id
      );

      if (existingIndex >= 0) {
        const newCart = [...state.cart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + action.payload.quantity,
          specialInstructions: action.payload.specialInstructions || newCart[existingIndex].specialInstructions,
        };
        newState = { ...state, cart: newCart };
        break;
      }

      newState = {
        ...state,
        cart: [...state.cart, {
          menuItem: action.payload.menuItem,
          quantity: action.payload.quantity,
          specialInstructions: action.payload.specialInstructions,
        }],
      };
      break;
    }

    case 'REMOVE_FROM_CART':
      newState = {
        ...state,
        cart: state.cart.filter((item) => item.menuItem.id !== action.payload),
      };
      break;

    case 'UPDATE_CART_QUANTITY': {
      if (action.payload.quantity <= 0) {
        newState = {
          ...state,
          cart: state.cart.filter((item) => item.menuItem.id !== action.payload.itemId),
        };
        break;
      }
      newState = {
        ...state,
        cart: state.cart.map((item) =>
          item.menuItem.id === action.payload.itemId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
      break;
    }

    case 'CLEAR_CART':
      newState = { ...state, cart: [] };
      break;

    case 'SET_GUEST_DETAILS':
      newState = {
        ...state,
        currentRoomNumber: action.payload.roomNumber,
        guestName: action.payload.name,
        contactNumber: action.payload.mobile,
      };
      break;

    case 'SET_ROOM_NUMBER':
      newState = { ...state, currentRoomNumber: action.payload };
      break;

    case 'PLACE_ORDER': {
      const total = state.cart.reduce(
        (sum, item) => sum + item.menuItem.price * item.quantity,
        0
      );

      const maxPrepTime = Math.max(
        ...state.cart.map((item) => item.menuItem.preparationTime || 15)
      );

      const newOrder: Order = {
        id: generateOrderId(),
        roomNumber: state.currentRoomNumber,
        guestName: state.guestName,
        contactNumber: state.contactNumber,
        items: [...state.cart],
        status: 'new',
        specialRequests: action.payload.specialRequests,
        createdAt: new Date(),
        updatedAt: new Date(),
        estimatedDelivery: maxPrepTime + 10,
        total,
      };

      newState = {
        ...state,
        orders: [newOrder, ...state.orders],
        cart: [],
        activeOrder: newOrder,
      };
      break;
    }

    case 'UPDATE_ORDER_STATUS':
      newState = {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status, updatedAt: new Date() }
            : order
        ),
        activeOrder: state.activeOrder?.id === action.payload.orderId
          ? { ...state.activeOrder, status: action.payload.status, updatedAt: new Date() }
          : state.activeOrder,
      };
      break;

    case 'ADD_ORDER':
      newState = {
        ...state,
        orders: [action.payload, ...state.orders],
      };
      break;

    case 'SET_ACTIVE_ORDER':
      newState = { ...state, activeOrder: action.payload };
      break;

    case 'UPDATE_MENU_ITEM':
      newState = {
        ...state,
        menuItems: state.menuItems.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      };
      break;

    case 'ADD_MENU_ITEM':
      newState = {
        ...state,
        menuItems: [...state.menuItems, action.payload],
      };
      break;

    case 'DELETE_MENU_ITEM':
      newState = {
        ...state,
        menuItems: state.menuItems.filter((item) => item.id !== action.payload),
      };
      break;

    case 'TOGGLE_ITEM_AVAILABILITY':
      newState = {
        ...state,
        menuItems: state.menuItems.map((item) =>
          item.id === action.payload ? { ...item, available: !item.available } : item
        ),
      };
      break;

    case 'LOAD_STATE':
      newState = { ...state, ...action.payload };
      break;

    default:
      return state;
  }

  // Persist state to localStorage
  localStorage.setItem('hotelApp_state', JSON.stringify(newState));
  return newState;
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  cartTotal: number;
  cartItemCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const cartTotal = state.cart.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0
  );

  const cartItemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('hotelApp_state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        // Correct date strings to Date objects for Orders
        if (parsedState.orders) {
          parsedState.orders = parsedState.orders.map((o: any) => ({
            ...o,
            createdAt: new Date(o.createdAt),
            updatedAt: new Date(o.updatedAt)
          }));
        }
        if (parsedState.activeOrder) {
          parsedState.activeOrder = {
            ...parsedState.activeOrder,
            createdAt: new Date(parsedState.activeOrder.createdAt),
            updatedAt: new Date(parsedState.activeOrder.updatedAt)
          };
        }
        dispatch({ type: 'LOAD_STATE', payload: parsedState });
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
  }, []);

  // Extract room number from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const room = params.get('room');
    if (room) {
      // Only set if not already set or if explicitly different (optional, but good for linking)
      // For now, respect the URL if present, but the Welcome Screen should be the primary entry.
      // dispatch({ type: 'SET_ROOM_NUMBER', payload: room }); 
    }
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, cartTotal, cartItemCount }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
