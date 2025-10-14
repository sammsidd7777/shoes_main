import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const ProductService = createApi({
  reducerPath: 'ProductService',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/products', 
  }),
  tagTypes: ['Product'],
  endpoints: (build) => ({
    // Add Product (POST)
    addProduct: build.mutation({
      query: (data) => ({
        url: '/add',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Product'],
    }),

    // Get Homepage Data (GET)
    getHomepageData: build.query({
      query: () => '/homepage',
    }),

    getByGenCat : build.query({
      query: ({gender,category})=> `/${gender}/${category}`
    }),

    // Get All Products by Category (GET)
    getAllProducts: build.query({
      query: (category) => `/all`,
    }),

    // Get Product Detail by ID (GET)
    getProductDetail: build.query({
      query: (id) => `/${id}`,
    }),

    // Delete Product by ID (DELETE)
    deleteProduct: build.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: 'DELETE',
      }),
    }),

   
  }),
});

// Export auto-generated hooks
export const {
  useAddProductMutation,
  useGetHomepageDataQuery,
  useGetAllProductsQuery,
  useGetProductDetailQuery,
  useDeleteProductMutation,
  useGetByGenCatQuery,
} = ProductService;
