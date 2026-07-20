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
import LocationService from "../service/LocationService";

const getErrorMessage = (error) =>
  (error.response &&
    error.response.data &&
    (error.response.data.Message || error.response.data.message)) ||
  error.message ||
  error.toString();

export const getLocationList = () => async (dispatch) => {
  dispatch({ type: LOCATION_LIST_REQUEST });
  return await LocationService.GetLocationList().then(
    (data) => {
      const list =
        (data.data && (data.data.ResultSet || data.data.resultSet)) || [];
      dispatch({
        type: LOCATION_LIST_SUCCESS,
        payload: { list },
      });
      return Promise.resolve(list);
    },
    (error) => {
      dispatch({
        type: LOCATION_LIST_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const addLocation = (payload) => async (dispatch) => {
  dispatch({ type: LOCATION_ADD_REQUEST });
  return await LocationService.AddLocation(payload).then(
    (data) => {
      dispatch({
        type: LOCATION_ADD_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: LOCATION_ADD_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};

export const updateLocation = (payload) => async (dispatch) => {
  dispatch({ type: LOCATION_UPDATE_REQUEST });
  return await LocationService.UpdateLocation(payload).then(
    (data) => {
      dispatch({
        type: LOCATION_UPDATE_SUCCESS,
        payload: { data: data.data },
      });
      return Promise.resolve(data.data);
    },
    (error) => {
      dispatch({
        type: LOCATION_UPDATE_FAIL,
        payload: { msg: getErrorMessage(error) },
      });
      return Promise.reject(error);
    }
  );
};
