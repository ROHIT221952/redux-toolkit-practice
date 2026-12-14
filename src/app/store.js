import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./features/employees/employeeSlice";

// Create Redux Store
export const store = configureStore({
  reducer: {
    employees: employeeReducer,
  },
});
