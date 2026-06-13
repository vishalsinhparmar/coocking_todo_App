import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token || localStorage.getItem('token');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      const refreshResult = await baseQuery(
        {
          url: '/api/auth/refresh-token',
          method: 'POST',
          body: { refreshToken },
        },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        const { accessToken, user, refreshToken: newRefreshToken } = refreshResult.data;
        localStorage.setItem('token', accessToken);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('refreshToken', newRefreshToken);
        api.dispatch({
          type: 'auth/setCredentials',
          payload: { user, token: accessToken, refreshToken: newRefreshToken },
        });

        result = await baseQuery(args, api, extraOptions);
      } else {
        api.dispatch({ type: 'auth/logout' });
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    } else {
      api.dispatch({ type: 'auth/logout' });
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
  }

  return result;
};

const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['User', 'MealPlan', 'GroceryList', 'Recipe', 'Ingredient'],
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/api/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation({
      query: (userData) => ({
        url: '/api/auth/register',
        method: 'POST',
        body: userData,
      }),
    }),
    logout: builder.mutation({
      query: () => ({
        url: '/api/auth/logout',
        method: 'POST',
      }),
    }),
    getProfile: builder.query({
      query: () => '/api/users/profile',
      providesTags: ['User'],
    }),
    updateProfile: builder.mutation({
      query: (data) => ({
        url: '/api/users/profile',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),
    getMealPlans: builder.query({
      query: () => '/api/meal-plans',
      providesTags: ['MealPlan'],
    }),
    createMealPlan: builder.mutation({
      query: (data) => ({
        url: '/api/meal-plans',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['MealPlan'],
    }),
    getGroceryLists: builder.query({
      query: () => '/api/grocery-lists',
      providesTags: ['GroceryList'],
    }),
    createGroceryList: builder.mutation({
      query: (data) => ({
        url: '/api/grocery-lists',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['GroceryList'],
    }),
    getRecipes: builder.query({
      query: (params) => ({
        url: '/api/recipes',
        params,
      }),
      providesTags: ['Recipe'],
    }),
    getIngredients: builder.query({
      query: (params) => ({
        url: '/api/ingredients',
        params,
      }),
      providesTags: ['Ingredient'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useGetMealPlansQuery,
  useCreateMealPlanMutation,
  useGetGroceryListsQuery,
  useCreateGroceryListMutation,
  useGetRecipesQuery,
  useGetIngredientsQuery,
} = apiSlice;

export default apiSlice;
