import { createSlice } from "@reduxjs/toolkit";

// NEW: Initial employee state
const initialState = {
  employees: [
    { id: 1, name: "Rohit", department: "Development" },
    { id: 2, name: "Amit", department: "Testing" },
  ],
};

// NEW: Create employee slice
const employeeSlice = createSlice({
  name: "employees",
  initialState: initialState,
  reducers: {
    // NEW: Add employee to Redux state
    addEmployee: (state, action) => {
      state.employees.push(action.payload);
    },

    // NEW: Remove employee from Redux state
    removeEmployee: (state, action) => {
      state.employees = state.employees.filter(
        (employee) => employee.id !== action.payload,
      );
    },

    // NEW: Update existing employee
    updateEmployee: (state, action) => {
      const employee = state.employees.find(
        (employee) => employee.id === action.payload.id,
      );

      if (employee) {
        employee.name = action.payload.name;
        employee.department = action.payload.department;
      }
    },
  },
});

// NEW: Export employee actions
export const { addEmployee, removeEmployee, updateEmployee } =
  employeeSlice.actions;

export default employeeSlice.reducer;
