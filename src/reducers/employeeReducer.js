import {
  EMPLOYEE_LIST_REQUEST,
  EMPLOYEE_LIST_SUCCESS,
  EMPLOYEE_LIST_FAIL,
  EMPLOYEE_ADD_REQUEST,
  EMPLOYEE_ADD_SUCCESS,
  EMPLOYEE_ADD_FAIL,
  EMPLOYEE_UPDATE_REQUEST,
  EMPLOYEE_UPDATE_SUCCESS,
  EMPLOYEE_UPDATE_FAIL,
} from "../constants/employeeConstants";

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const employeeReducer = (state = initialState, action) => {
  switch (action.type) {
    case EMPLOYEE_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case EMPLOYEE_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case EMPLOYEE_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case EMPLOYEE_ADD_REQUEST:
    case EMPLOYEE_UPDATE_REQUEST:
      return { ...state, saving: true, msg: null };
    case EMPLOYEE_ADD_SUCCESS:
    case EMPLOYEE_UPDATE_SUCCESS:
      return { ...state, saving: false, msg: null };
    case EMPLOYEE_ADD_FAIL:
    case EMPLOYEE_UPDATE_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default employeeReducer;
