import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const PaymentService = createApi({
  reducerPath: 'PaymentService',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/payment',
    credentials: 'include',
  }),
  endpoints: (build) => ({
    // Create Order (GET request) → use query instead of mutation
    createOrder: build.mutation({
      query: ({ id, num }) => ({
        url: '/CreateOrder',
        method: 'POST',
        body: { id, num }, // send order info in body
      }),
    }),
    allOrder:build.mutation({
      query:()=>({
         url: '/all',
        method: 'POST',
      })
    }),


    // Verify Payment (POST) → mutation is correct
    verifyPayment: build.mutation({
      query: (data) => ({
        url: '/VerifiyPayment',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

// Export hooks
export const {
  useAllOrderMutation,
  useCreateOrderMutation,   // for GET request
  useVerifyPaymentMutation, // for POST
} = PaymentService;
