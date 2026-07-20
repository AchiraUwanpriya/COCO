import axios from "axios";

// GET GetLocations -> list of Location records
const GetLocationList = async () => {
  return axios.get(`Location/GetLocations`).then((response) => response);
};

// POST AddLocation -> insert a new Location record (raw JSON body)
const AddLocation = async (payload) => {
  const config = {
    method: "post",
    url: `Location/AddLocation`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

// POST UpdateLocation -> update an existing Location record (raw JSON body)
const UpdateLocation = async (payload) => {
  const config = {
    method: "post",
    url: `Location/UpdateLocation`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const locationService = {
  GetLocationList,
  AddLocation,
  UpdateLocation,
};

export default locationService;
