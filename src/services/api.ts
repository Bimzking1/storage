import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { InventoryItem, Temperature, LocationItem } from '../types/storage.types';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }),
  tagTypes: ['Temperatures', 'Inventory', 'Locations'],
  endpoints: (builder) => ({
    getTemperatures: builder.query<Temperature[], void>({
      query: () => '/temperatures',
      providesTags: ['Temperatures'],
    }),
    getInventory: builder.query<InventoryItem[], void>({
      query: () => '/inventory',
      providesTags: ['Inventory'],
    }),
    getLocations: builder.query<LocationItem[], void>({
      query: () => '/locations',
      providesTags: ['Locations'],
    }),
  }),
});

export const {
  useGetTemperaturesQuery,
  useGetInventoryQuery,
  useGetLocationsQuery,
} = api;
