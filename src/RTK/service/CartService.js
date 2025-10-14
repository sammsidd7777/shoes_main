import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const CartService = createApi({
  reducerPath: 'CartService',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/cart', // adjust to your backend URL
    credentials: 'include',
  }),
  endpoints: (build) => ({
    // Add to Cart
    addToCart: build.mutation({
      query: (productId) => ({
        url: "/",
        method: 'POST',
        body:{productId},
      }),
    }),

    // Get All Cart Items
    getAllCartItems: build.query({
      query: () => '/all',
    }),

    // Update Quantity
    updateQuantity: build.mutation({
      query: ({ cartItemId, quantity }) => ({
        url: `/updateQuntity/${cartItemId}/${quantity}`,
        method: 'GET',
      }),
    }),

    // Delete Cart Item
    deleteCartItem: build.mutation({
      query: (id) => ({
        url: `/Deletecartitem/${id}`,
        method: 'GET',
      }),
    }),
  }),
});

// Hooks
export const {
  useAddToCartMutation,
  useGetAllCartItemsQuery, 
  useUpdateQuantityMutation,
  useDeleteCartItemMutation,
} = CartService;
