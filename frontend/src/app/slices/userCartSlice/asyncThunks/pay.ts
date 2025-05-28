import { createAsyncThunk } from '@reduxjs/toolkit';

import { payForUserCart } from '@api/PaymentService';

export const payUserCartAsync = createAsyncThunk('cart/pay', payForUserCart);
