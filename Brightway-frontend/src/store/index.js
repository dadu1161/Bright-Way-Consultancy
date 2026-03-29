import { configureStore } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
// const teamSlice = createSlice({
//   name: "teamSlice",
//   initialState: { teams: [] },
//   reducers: {
//     setTeams(state, action) {
//       state.teams = action.payload;
//     },
//   },
// });
const testimonialSlice = createSlice({
    name: "testimonialSlice",
    initialState: { testimonials: [] },
    reducers: {
        setTestimonials(state, action) {
        state.testimonials = action.payload;
      },
    },
  });
  const destinationsSlice = createSlice({
    name: "destinationsSlice",
    initialState: { destinations: [] },
    reducers: {
      setDestinations: (state, action) => {
        state.destinations = action.payload;
      },
    },
  });
  const spinnerSlice = createSlice({
    name: "loader",
    initialState: { isLoading: false },
    reducers: {
      setIsLoading: (state, action) => {
        state.isLoading = action.payload;
      },
    },
  });
 
 

const store = configureStore({
  reducer: {
    testimonial: testimonialSlice.reducer,
    destination: destinationsSlice.reducer,  
    spinner:spinnerSlice.reducer, 
  },
});
export const actions = {
  testimonialAction: testimonialSlice.actions,
    destinationAction: destinationsSlice.actions,
  loadingAction:spinnerSlice.actions,

};
export default store;
