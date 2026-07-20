import axios from "axios";

// GET GetShifts -> list of Shift records
const GetShiftList = async () => {
  return axios.get(`Shift/GetShifts`).then((response) => response);
};

// POST AddShift -> insert a new Shift record (raw JSON body)
const AddShift = async (payload) => {
  const config = {
    method: "post",
    url: `Shift/AddShift`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

// POST UpdateShift -> update an existing Shift record (raw JSON body)
const UpdateShift = async (payload) => {
  const config = {
    method: "post",
    url: `Shift/UpdateShift`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const shiftService = {
  GetShiftList,
  AddShift,
  UpdateShift,
};

export default shiftService;
