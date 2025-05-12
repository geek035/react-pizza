import { UserCart } from '@api/CartService/getUserCart';
import { createContext } from 'react';

export const CartContext = createContext<UserCart[]>([]);
