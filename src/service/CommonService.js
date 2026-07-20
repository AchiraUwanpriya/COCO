import axios from "axios";

const readAuthKey = () => {
  const raw = sessionStorage.getItem("token");
  if (!raw) return "";
  try {
    const parsed = JSON.parse(raw);
    return parsed || raw;
  } catch (err) {
    return raw;
  }
};

const GetAccessHeadComponent = async () => {
  return axios.post(`Access/GetAccessHeadComponent`).then((response) => {
    return response;
  });
};

const GetUserByServiceNo = async () => {
  return axios.post(`login/GetUserByServiceNo`).then((response) => {
    if (
      response.data &&
      response.data.ResultSet &&
      response.data.ResultSet.length > 0
    ) {
      const serviceNo = response.data.ResultSet[0].ServiceNo;
      localStorage.setItem("ServiceNo", serviceNo);
    }
    return response;
  });
};

export default {
  readAuthKey,
  GetAccessHeadComponent,
  GetUserByServiceNo,
};
