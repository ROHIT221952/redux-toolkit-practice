// For reading data from the Redux store and dispatching actions
import { useSelector, useDispatch } from "react-redux";

// Importing employee actions from the employee slice
import {
  addEmployee,
  removeEmployee,
  updateEmployee,
} from "./app/features/employees/employeeSlice";

function App() {
  // Redux Store se employees ki list read karna
  const employees = useSelector((state) => state.employees.employees);

  // A dispatch function for sending actions to the Redux store
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Redux Toolkit Practice</h1>

      <button
        onClick={() =>
          dispatch(
            addEmployee({
              id: 3,
              name: "Rahul",
              department: "HR",
            }),
          )
        }
      >
        Add Employee
      </button>

      <ul>
        {employees.map((employee) => (
          <li key={employee.id}>
            {employee.name} - {employee.department}
            <button onClick={() => dispatch(removeEmployee(employee.id))}>
              Delete
            </button>
            
            <button
              onClick={() =>
                dispatch(
                  updateEmployee({
                    id: employee.id,
                    name: "Updated Name",
                    department: "Updated Department",
                  }),
                )
              }
            >
              Update
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
