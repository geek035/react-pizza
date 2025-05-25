import { createAsyncThunk } from '@reduxjs/toolkit';

import { addToUserCart } from '@api/CartService';

export const addUserCartAsync = createAsyncThunk('cart/add', addToUserCart);
