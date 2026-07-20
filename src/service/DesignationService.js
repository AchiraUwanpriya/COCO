import axios from "axios";

// GET GetDesignations -> list of Designation records
const GetDesignationList = async () => {
  return axios.get(`Designation/GetDesignations`).then((response) => response);
};

// POST AddDesignation -> insert a new Designation record (raw JSON body)
const AddDesignation = async (payload) => {
  const config = {
    method: "post",
    url: `Designation/AddDesignation`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

// POST UpdateDesignation -> update an existing Designation record (raw JSON body)
const UpdateDesignation = async (payload) => {
  const config = {
    method: "post",
    url: `Designation/UpdateDesignation`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const designationService = {
  GetDesignationList,
  AddDesignation,
  UpdateDesignation,
};

export default designationService;
