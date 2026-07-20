import axios from "axios";

// GET GetGrades -> list of Grade records
const GetGradeList = async () => {
  return axios.get(`Grade/GetGrades`).then((response) => response);
};

// POST AddGrade -> insert a new Grade record (raw JSON body)
const AddGrade = async (payload) => {
  const config = {
    method: "post",
    url: `Grade/AddGrade`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

// POST UpdateGrade -> update an existing Grade record (raw JSON body)
const UpdateGrade = async (payload) => {
  const config = {
    method: "post",
    url: `Grade/UpdateGrade`,
    headers: { "Content-Type": "application/json" },
    data: payload,
  };
  return axios.request(config).then((response) => response);
};

const gradeService = {
  GetGradeList,
  AddGrade,
  UpdateGrade,
};

export default gradeService;
