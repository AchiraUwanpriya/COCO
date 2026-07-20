import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";
import message from "./reducers/message";
import { authReducer } from "./reducers/userReducers";
import {
  GetAccessHeadComponent,
  GetUserByServiceNo,
} from "./reducers/publicReducer";
import employeeReducer from "./reducers/employeeReducer";
import bankReducer from "./reducers/bankReducer";
import departmentReducer from "./reducers/departmentReducer";
import designationReducer from "./reducers/designationReducer";
import employeeCategoryReducer from "./reducers/employeeCategoryReducer";
import gradeReducer from "./reducers/gradeReducer";
import locationReducer from "./reducers/locationReducer";
import shiftReducer from "./reducers/shiftReducer";
import branchReducer from "./reducers/branchReducer";
import bankBranchReducer from "./reducers/bankBranchReducer";
import payrollReducer from "./reducers/payrollReducer";

const reducer = combineReducers({
  message: message,
  auth: authReducer,
  headComponent: GetAccessHeadComponent,
  userbyServiceNo: GetUserByServiceNo,
  employee: employeeReducer,
  bank: bankReducer,
  bankBranch: bankBranchReducer,
  department: departmentReducer,
  designation: designationReducer,
  employeeCategory: employeeCategoryReducer,
  grade: gradeReducer,
  location: locationReducer,
  shift: shiftReducer,
  branch: branchReducer,
  payroll: payrollReducer,
});

const middleware = [thunk];
const store = createStore(
  reducer,
  composeWithDevTools(applyMiddleware(...middleware))
);

export default store;
