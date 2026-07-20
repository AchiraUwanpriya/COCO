import {
  LOCATION_LIST_REQUEST,
  LOCATION_LIST_SUCCESS,
  LOCATION_LIST_FAIL,
  LOCATION_ADD_REQUEST,
  LOCATION_ADD_SUCCESS,
  LOCATION_ADD_FAIL,
  LOCATION_UPDATE_REQUEST,
  LOCATION_UPDATE_SUCCESS,
  LOCATION_UPDATE_FAIL,
} from "../constants/locationConstants";

const initialState = {
  list: [],
  loading: false,
  saving: false,
  msg: null,
};

const locationReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOCATION_LIST_REQUEST:
      return { ...state, loading: true, msg: null };
    case LOCATION_LIST_SUCCESS:
      return { ...state, loading: false, list: action.payload.list, msg: null };
    case LOCATION_LIST_FAIL:
      return { ...state, loading: false, msg: action.payload.msg };

    case LOCATION_ADD_REQUEST:
    case LOCATION_UPDATE_REQUEST:
      return { ...state, saving: true, msg: null };
    case LOCATION_ADD_SUCCESS:
    case LOCATION_UPDATE_SUCCESS:
      return { ...state, saving: false, msg: null };
    case LOCATION_ADD_FAIL:
    case LOCATION_UPDATE_FAIL:
      return { ...state, saving: false, msg: action.payload.msg };

    default:
      return state;
  }
};

export default locationReducer;
