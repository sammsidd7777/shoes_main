import { configureStore } from "@reduxjs/toolkit";
import { AuthService } from "./service/AuthService";
import authReducer from "./redux/slice/AuthSlice";
import { CartService } from "./service/CartService";
import { PaymentService } from "./service/PaymentService";
import { ProductService } from "./service/ProductService";

export const store = configureStore({
  reducer: {
    auth: authReducer, // ✅ your slice
    [AuthService.reducerPath]: AuthService.reducer,
    [CartService.reducerPath]: CartService.reducer,
    [PaymentService.reducerPath]: PaymentService.reducer,
    [ProductService.reducerPath]: ProductService.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(AuthService.middleware)
      .concat(CartService.middleware)
      .concat(PaymentService.middleware)
      .concat(ProductService.middleware),
});
 