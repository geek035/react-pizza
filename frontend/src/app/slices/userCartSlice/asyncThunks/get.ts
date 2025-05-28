import { createAsyncThunk } from '@reduxjs/toolkit';

import { getUserCart } from '@api/CartService';

export const getUserCartAsync = createAsyncThunk('cart/get', getUserCart);
