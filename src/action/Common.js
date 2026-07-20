import {
  HEAD_ACCESS_FAIL,
  HEAD_ACCESS_REQUEST,
  HEAD_ACCESS_SUCCESS,
} from "../constants/HeadAccessContant";

import CommonService from "../service/CommonService";

export const GetAccessHeadComponent = () => async (dispatch) => {
  dispatch({
    type: HEAD_ACCESS_REQUEST,
  });

  return await CommonService.GetAccessHeadComponent().then(
    (data) => {
      if (data.status === 200) {
        dispatch({
          type: HEAD_ACCESS_SUCCESS,
          payload: {
            headComponent: data.data.ResultSet,
          },
        });
      } else {
        dispatch({
          type: HEAD_ACCESS_FAIL,
          payload: {
            msg: "Failed to load access components",
          },
        });
      }
      return Promise.resolve();
    },
    (error) => {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();
      dispatch({
        type: HEAD_ACCESS_FAIL,
        payload: {
          msg: message,
        },
      });
    },
  );
};
