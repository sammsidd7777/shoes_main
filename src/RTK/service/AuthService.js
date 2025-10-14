import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const AuthService = createApi({
  reducerPath: 'AuthService',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/user',
    credentials: 'include', // ensures cookies are sent
  }),
  endpoints: (build) => ({
    // Login
    loginUser: build.mutation({
      query: (data) => ({
        url: "/login",
        method: "POST",
        body: data,
      }),
    }),

    // Signup
    signupUser: build.mutation({
      query: (data) => ({
        url: "/singup",
        method: "POST",
        body: data,
      }),
    }),

    // Logout
    logout: build.mutation({
      query: () => ({
        url: "/logout",
        method: "POST", // confirm your backend expects POST
      }),
    }),

    // ✅ Fetch All Customers (GET)
    getAllCustomers: build.query({
      query: () => "/all",
    }),
        getdashboardStats : build.query({
      query: ()=> `/dashboard-stats`
    }),
  }),
})

// ✅ Export generated hooks
export const { 
    useGetdashboardStatsQuery,
  
  useLoginUserMutation,
  useSignupUserMutation,
  useLogoutMutation,
  useGetAllCustomersQuery, // <-- correct name
} = AuthService
