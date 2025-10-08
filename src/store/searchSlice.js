import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  searchedPlaces: [],
  results: [],
  loading: false,
  error: null,
};

export const fetchPlaces = createAsyncThunk(
  "search/fetchPlaces",
  async ({ query, serviceInstance, location }, { rejectWithValue }) => {
    return new Promise((resolve, reject) => {
      if (!serviceInstance || !query) return resolve([]);

      const request = {
        location,
        radius: "500",
        query,
      };

      serviceInstance.textSearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK) {
          const places = results.map((result) => ({
            id: result.place_id,
            item: result,
            label: `${result.name}@${result.formatted_address}`,
            value: `${result.name}@${result.formatted_address}`,
          }));
          resolve(places);
        } else {
          reject(rejectWithValue(status));
        }
      });
    });
  }
);

export const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    addSearchedPlace: (state, action) => {
      const index = state.searchedPlaces.findIndex((place) => {
        return place.id === action.payload.id;
      });

      if (index >= 0) return;
      state.searchedPlaces.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlaces.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlaces.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(fetchPlaces.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch places";
      });
  },
});

// Action creators are generated for each case reducer function
export const { addSearchedPlace } = searchSlice.actions;

export default searchSlice.reducer;
