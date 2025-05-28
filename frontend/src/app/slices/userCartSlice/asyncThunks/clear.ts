import { createAsyncThunk } from '@reduxjs/toolkit';

import { clearUserCart } from '@api/CartService/clearUserCart';

export const clearUserCartAsync = createAsyncThunk('cart/clear', clearUserCart);
