import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Paper,
  Tabs,
  Tab,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Chip,
  Button,
  IconButton,
  TextField,
  InputAdornment,
} from "@mui/material";
import FolderCopyIcon from "@mui/icons-material/FolderCopy";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/EditOutlined";
import SearchIcon from "@mui/icons-material/Search";
import { toast } from "react-toastify";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import FormModal from "../../../Components/FormModal/FormModal";
import BranchesByBank from "./BranchesByBank";

import { getBankList, addBank, updateBank } from "../../../action/Bank";
import { getDepartmentList, addDepartment, updateDepartment } from "../../../action/Department";
import { getDesignationList, addDesignation, updateDesignation } from "../../../action/Designation";
import { getEmployeeCategoryList, addEmployeeCategory, updateEmployeeCategory } from "../../../action/EmployeeCategory";
import { getGradeList, addGrade, updateGrade } from "../../../action/Grade";
import { getLocationList, addLocation, updateLocation } from "../../../action/Location";
import { getShiftList, addShift, updateShift } from "../../../action/Shift";
import { getBranchList, addBranch } from "../../../action/Branch";

import { pick, getRowId, getRowCode, getRowName, getRowIsActive, getRowRemarks, getCurrentServiceNo, toSelectOptions } from "../../../utils/masterDataUtils";
import { act } from "react";

const PRIMARY = "#1B5C20";

// ---------------------------------------------------------------------------
// One config entry per tab. Each drives: loading the list, the Add/Edit
// dialogs, and how a row maps to Code / Name / Status for the table.
// Grade currently points at the Department endpoints because that's exactly
// what was provided for it (looks like the Grade API spec was copy-pasted
// from Department) - swap idKeys/getAction/addAction/updateAction/urlSegment
// there once the real Grade endpoint is confirmed.
// ---------------------------------------------------------------------------
const useTabConfigs = () => {
  const dispatch = useDispatch();
  const currentUser = getCurrentServiceNo();
  const bankState = useSelector((s) => s.bank);
  const bankOptions = useMemo(
    () => toSelectOptions(bankState.list, ["HBD_BANK_ID", "BankId", "bankId"], ["HBD_BANK_NAME", "BankName", "bankName"]),
    [bankState.list]
  );

  return [
    {
      key: "departments",
      label: "Departments",
      stateKey: "department",
      idKeys: ["DepartmentId", "departmentId"],
      codeKeys: ["DepartmentCode", "departmentCode"],
      nameKeys: ["DepartmentName", "departmentName"],
      remarksKeys: ["Remarks", "remarks"],
      load: () => dispatch(getDepartmentList()),
      addFields: [
        { name: "code", label: "Department Code", required: true, half: true },
        { name: "name", label: "Department Name", required: true, half: true },
        { name: "description", label: "Description" },
        { name: "isActive", label: "Active", type: "checkbox" },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      // Note: UpdateDepartment API only accepts name + remarks (no code/description/isActive).
      updateFields: [
        { name: "name", label: "Department Name", required: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      submitAdd: (values) =>
        dispatch(
          addDepartment({
            p_departmentCode: values.code,
            p_departmentName: values.name,
            p_description: values.description || "",
            p_createdBy: currentUser,
            p_isActive: values.isActive ? 1 : 0,
            p_remarks: values.remarks || "",
          })
        ),
      submitUpdate: (values, id) =>
        dispatch(
          updateDepartment({
            p_departmentId: id,
            p_departmentName: values.name,
            p_remarks: values.remarks || "",
            p_updatedBy: currentUser,
          })
        ),
      rowToValues: (row) => ({
        code: getRowCode(row, ["DepartmentCode", "departmentCode"]),
        name: getRowName(row, ["DepartmentName", "departmentName"]),
        description: row.Description || row.description || "",
        isActive: getRowIsActive(row),
        remarks: getRowRemarks(row),
      }),
    },
    {
      key: "locations",
      label: "Locations",
      stateKey: "location",
      idKeys: ["LocationId", "locationId"],
      codeKeys: ["LocationCode", "locationCode"],
      nameKeys: ["LocationName", "locationName"],
      remarksKeys: ["Remarks", "remarks"],
      load: () => dispatch(getLocationList()),
      addFields: [
        { name: "code", label: "Location Code", required: true, half: true },
        { name: "name", label: "Location Name", required: true, half: true },
        { name: "address", label: "Address" },
        { name: "latitude", label: "Latitude", half: true },
        { name: "longitude", label: "Longitude", half: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      updateFields: [
        { name: "code", label: "Location Code", required: true, half: true },
        { name: "name", label: "Location Name", required: true, half: true },
        { name: "address", label: "Address" },
        { name: "latitude", label: "Latitude", half: true },
        { name: "longitude", label: "Longitude", half: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      validate: (values) => {
        const errs = {};
        if (values.latitude && isNaN(Number(values.latitude))) errs.latitude = "Enter a valid latitude";
        if (values.longitude && isNaN(Number(values.longitude))) errs.longitude = "Enter a valid longitude";
        return errs;
      },
      submitAdd: (values) =>
        dispatch(
          addLocation({
            p_locationCode: values.code,
            p_locationName: values.name,
            p_address: values.address || "",
            p_latitude: values.latitude || "",
            p_longitude: values.longitude || "",
            p_createdBy: currentUser,
            p_remarks: values.remarks || "",
          })
        ),
      submitUpdate: (values, id) =>
        dispatch(
          updateLocation({
            p_locationId: id,
            p_locationCode: values.code,
            p_locationName: values.name,
            p_address: values.address || "",
            p_latitude: values.latitude || "",
            p_longitude: values.longitude || "",
            p_updatedBy: currentUser,
            p_remarks: values.remarks || "",
          })
        ),
      rowToValues: (row) => ({
        code: getRowCode(row, ["LocationCode", "locationCode"]),
        name: getRowName(row, ["LocationName", "locationName"]),
        address: row.Address || row.address || "",
        latitude: row.Latitude || row.latitude || "",
        longitude: row.Longitude || row.longitude || "",
        remarks: getRowRemarks(row),
      }),
    },
    {
      key: "designations",
      label: "Designations",
      stateKey: "designation",
      idKeys: ["DesignationId", "designationId"],
      codeKeys: ["DesignationCode", "designationCode"],
      nameKeys: ["DesignationName", "designationName"],
      remarksKeys: ["Remarks", "remarks"],
      load: () => dispatch(getDesignationList()),
      addFields: [
        { name: "code", label: "Designation Code", required: true, half: true },
        { name: "name", label: "Designation Name", required: true, half: true },
        { name: "abbreviation", label: "Abbreviation", half: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      // Note: UpdateDesignation API only accepts name + remarks.
      updateFields: [
        { name: "name", label: "Designation Name", required: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      submitAdd: (values) =>
        dispatch(
          addDesignation({
            p_designationCode: values.code,
            p_designationName: values.name,
            p_abbreviation: values.abbreviation || "",
            p_createdBy: currentUser,
            p_remarks: values.remarks || "",
          })
        ),
      submitUpdate: (values, id) =>
        dispatch(
          updateDesignation({
            p_designationId: id,
            p_designationName: values.name,
            p_remarks: values.remarks || "",
            p_updatedBy: currentUser,
          })
        ),
      rowToValues: (row) => ({
        code: getRowCode(row, ["DesignationCode", "designationCode"]),
        name: getRowName(row, ["DesignationName", "designationName"]),
        abbreviation: row.Abbreviation || row.abbreviation || "",
        remarks: getRowRemarks(row),
      }),
    },
    {
      key: "employeeCategories",
      label: "Employment Types",
      stateKey: "employeeCategory",
      idKeys: ["CategoryId", "categoryId"],
      codeKeys: ["CategoryCode", "categoryCode"],
      nameKeys: ["CategoryName", "categoryName"],
      remarksKeys: ["Remarks", "remarks"],
      load: () => dispatch(getEmployeeCategoryList()),
      addFields: [
        { name: "code", label: "Category Code", required: true, half: true },
        { name: "name", label: "Category Name", required: true, half: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      updateFields: [
        { name: "code", label: "Category Code", required: true, half: true },
        { name: "name", label: "Category Name", required: true, half: true },
        { name: "isActive", label: "Active", type: "checkbox" },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      submitAdd: (values) =>
        dispatch(
          addEmployeeCategory({
            p_categoryCode: values.code,
            p_categoryName: values.name,
            p_createdBy: currentUser,
            p_remarks: values.remarks || "",
          })
        ),
      submitUpdate: (values, id) =>
        dispatch(
          updateEmployeeCategory({
            p_categoryId: id,
            p_categoryCode: values.code,
            p_categoryName: values.name,
            p_updatedBy: currentUser,
            p_isActive: Boolean(values.isActive),
            p_remarks: values.remarks || "",
          })
        ),
      rowToValues: (row) => ({
        code: getRowCode(row, ["CategoryCode", "categoryCode"]),
        name: getRowName(row, ["CategoryName", "categoryName"]),
        isActive: getRowIsActive(row),
        remarks: getRowRemarks(row),
      }),
    },
    {
      key: "grades",
      label: "Grades",
      stateKey: "grade",
      idKeys: ["GradeId", "gradeId"],
      codeKeys: ["GradeCode", "gradeCode"],
      nameKeys: ["GradeName", "gradeName"],
      remarksKeys: ["Remarks", "remarks"],
      load: () => dispatch(getGradeList()),
      addFields: [
        { name: "code", label: "Grade Code", required: true, half: true },
        { name: "name", label: "Grade Name", required: true, half: true },
        { name: "minSalary", label: "Minimum Salary", type: "number", half: true },
        { name: "maxSalary", label: "Maximum Salary", type: "number", half: true },
        { name: "isActive", label: "Active", type: "checkbox" },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      updateFields: [
        { name: "code", label: "Grade Code", required: true, half: true },
        { name: "name", label: "Grade Name", required: true, half: true },
        { name: "minSalary", label: "Minimum Salary", type: "number", half: true },
        { name: "maxSalary", label: "Maximum Salary", type: "number", half: true },
        { name: "isActive", label: "Active", type: "checkbox" },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      validate: (values) => {
        const errs = {};
        if (values.minSalary !== "" && values.minSalary !== undefined && isNaN(Number(values.minSalary))) {
          errs.minSalary = "Enter a valid number";
        }
        if (values.maxSalary !== "" && values.maxSalary !== undefined && isNaN(Number(values.maxSalary))) {
          errs.maxSalary = "Enter a valid number";
        }
        if (
          values.minSalary !== "" &&
          values.maxSalary !== "" &&
          values.minSalary !== undefined &&
          values.maxSalary !== undefined &&
          !isNaN(Number(values.minSalary)) &&
          !isNaN(Number(values.maxSalary)) &&
          Number(values.maxSalary) < Number(values.minSalary)
        ) {
          errs.maxSalary = "Maximum salary can't be less than minimum salary";
        }
        return errs;
      },
      submitAdd: (values) =>
        dispatch(
          addGrade({
            p_gradeCode: values.code,
            p_gradeName: values.name,
            p_minSalary: values.minSalary ? Number(values.minSalary) : 0,
            p_maxSalary: values.maxSalary ? Number(values.maxSalary) : 0,
            p_createdBy: currentUser,
            p_isActive: values.isActive ? 1 : 0,
            p_remarks: values.remarks || "",
          })
        ),
      submitUpdate: (values, id) =>
        dispatch(
          updateGrade({
            p_gradeId: id,
            p_gradeCode: values.code,
            p_gradeName: values.name,
            p_minSalary: values.minSalary ? Number(values.minSalary) : 0,
            p_maxSalary: values.maxSalary ? Number(values.maxSalary) : 0,
            p_updatedBy: currentUser,
            p_isActive: values.isActive ? 1 : 0,
            p_remarks: values.remarks || "",
          })
        ),
      rowToValues: (row) => ({
        code: getRowCode(row, ["GradeCode", "gradeCode"]),
        name: getRowName(row, ["GradeName", "gradeName"]),
        minSalary: pick(row, ["MinSalary", "minSalary"]),
        maxSalary: pick(row, ["MaxSalary", "maxSalary"]),
        isActive: getRowIsActive(row),
        remarks: getRowRemarks(row),
      }),
    },
    {
      key: "shifts",
      label: "Shifts",
      stateKey: "shift",
      idKeys: ["ShiftId", "shiftId"],
      codeKeys: ["ShiftCode", "shiftCode"],
      nameKeys: ["ShiftName", "shiftName"],
      remarksKeys: ["Remarks", "remarks"],
      load: () => dispatch(getShiftList()),
      addFields: [
        { name: "code", label: "Shift Code", required: true, half: true },
        { name: "name", label: "Shift Name", required: true, half: true },
        { name: "startTime", label: "Start Time (HH:MM:SS)", required: true, half: true },
        { name: "endTime", label: "End Time (HH:MM:SS)", required: true, half: true },
        { name: "breakStartTime", label: "Break Start Time (HH:MM:SS)", half: true },
        { name: "breakEndTime", label: "Break End Time (HH:MM:SS)", half: true },
        { name: "breakDurationMin", label: "Break Duration (min)", type: "number", half: true },
        { name: "graceInMin", label: "Grace In (min)", type: "number", half: true },
        { name: "graceOutMin", label: "Grace Out (min)", type: "number", half: true },
        { name: "halfDayHours", label: "Half Day Hours", type: "number", half: true },
        { name: "fullDayHours", label: "Full Day Hours", type: "number", half: true },
        { name: "otAfterMinutes", label: "OT After (min)", type: "number", half: true },
        { name: "shiftColor", label: "Shift Color (e.g. #4CAF50)", half: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      updateFields: [
        { name: "code", label: "Shift Code", required: true, half: true },
        { name: "name", label: "Shift Name", required: true, half: true },
        { name: "startTime", label: "Start Time (HH:MM:SS)", required: true, half: true },
        { name: "endTime", label: "End Time (HH:MM:SS)", required: true, half: true },
        { name: "breakStartTime", label: "Break Start Time (HH:MM:SS)", half: true },
        { name: "breakEndTime", label: "Break End Time (HH:MM:SS)", half: true },
        { name: "breakDurationMin", label: "Break Duration (min)", type: "number", half: true },
        { name: "graceInMin", label: "Grace In (min)", type: "number", half: true },
        { name: "graceOutMin", label: "Grace Out (min)", type: "number", half: true },
        { name: "halfDayHours", label: "Half Day Hours", type: "number", half: true },
        { name: "fullDayHours", label: "Full Day Hours", type: "number", half: true },
        { name: "otAfterMinutes", label: "OT After (min)", type: "number", half: true },
        { name: "shiftColor", label: "Shift Color (e.g. #4CAF50)", half: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      validate: (values) => {
        const errs = {};
        const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;
        ["startTime", "endTime", "breakStartTime", "breakEndTime"].forEach((f) => {
          if (values[f] && !TIME_RE.test(values[f])) {
            errs[f] = "Use HH:MM or HH:MM:SS (24-hour)";
          }
        });
        if (values.startTime && values.endTime && TIME_RE.test(values.startTime) && TIME_RE.test(values.endTime) && values.endTime <= values.startTime) {
          errs.endTime = "End time must be after start time";
        }
        ["breakDurationMin", "graceInMin", "graceOutMin", "halfDayHours", "fullDayHours", "otAfterMinutes"].forEach((f) => {
          if (values[f] !== "" && values[f] !== undefined && (isNaN(Number(values[f])) || Number(values[f]) < 0)) {
            errs[f] = "Enter a valid non-negative number";
          }
        });
        return errs;
      },
      submitAdd: (values) =>
        dispatch(
          addShift({
            p_shiftCode: values.code,
            p_shiftName: values.name,
            p_startTime: values.startTime,
            p_endTime: values.endTime,
            p_breakStartTime: values.breakStartTime || null,
            p_breakEndTime: values.breakEndTime || null,
            p_breakDurationMin: values.breakDurationMin ? Number(values.breakDurationMin) : 0,
            p_graceInMin: values.graceInMin ? Number(values.graceInMin) : 0,
            p_graceOutMin: values.graceOutMin ? Number(values.graceOutMin) : 0,
            p_halfDayHours: values.halfDayHours ? Number(values.halfDayHours) : 0,
            p_fullDayHours: values.fullDayHours ? Number(values.fullDayHours) : 0,
            p_otAfterMinutes: values.otAfterMinutes ? Number(values.otAfterMinutes) : 0,
            p_shiftColor: values.shiftColor || "",
            p_createdBy: currentUser,
            p_remarks: values.remarks || "",
          })
        ),
      submitUpdate: (values, id) =>
        dispatch(
          updateShift({
            p_shiftId: id,
            p_shiftCode: values.code,
            p_shiftName: values.name,
            p_startTime: values.startTime,
            p_endTime: values.endTime,
            p_breakStartTime: values.breakStartTime || null,
            p_breakEndTime: values.breakEndTime || null,
            p_breakDurationMin: values.breakDurationMin ? Number(values.breakDurationMin) : 0,
            p_graceInMin: values.graceInMin ? Number(values.graceInMin) : 0,
            p_graceOutMin: values.graceOutMin ? Number(values.graceOutMin) : 0,
            p_halfDayHours: values.halfDayHours ? Number(values.halfDayHours) : 0,
            p_fullDayHours: values.fullDayHours ? Number(values.fullDayHours) : 0,
            p_otAfterMinutes: values.otAfterMinutes ? Number(values.otAfterMinutes) : 0,
            p_shiftColor: values.shiftColor || "",
            p_updatedBy: currentUser,
            p_remarks: values.remarks || "",
          })
        ),
      rowToValues: (row) => ({
        code: getRowCode(row, ["ShiftCode", "shiftCode"]),
        name: getRowName(row, ["ShiftName", "shiftName"]),
        startTime: pick(row, ["StartTime", "startTime"]),
        endTime: pick(row, ["EndTime", "endTime"]),
        breakStartTime: pick(row, ["BreakStartTime", "breakStartTime"]),
        breakEndTime: pick(row, ["BreakEndTime", "breakEndTime"]),
        breakDurationMin: pick(row, ["BreakDurationMin", "breakDurationMin"]),
        graceInMin: pick(row, ["GraceInMin", "graceInMin"]),
        graceOutMin: pick(row, ["GraceOutMin", "graceOutMin"]),
        halfDayHours: pick(row, ["HalfDayHours", "halfDayHours"]),
        fullDayHours: pick(row, ["FullDayHours", "fullDayHours"]),
        otAfterMinutes: pick(row, ["OtAfterMinutes", "otAfterMinutes"]),
        shiftColor: pick(row, ["ShiftColor", "shiftColor"]),
        remarks: getRowRemarks(row),
      }),
    },
    {
      key: "banks",
      label: "Banks",
      stateKey: "bank",
      idKeys: ["HBD_BANK_ID", "BankId", "bankId"],
      codeKeys: ["HBD_BANK_CODE", "BankCode", "bankCode"],
      nameKeys: ["HBD_BANK_NAME", "BankName", "bankName"],
      remarksKeys: ["HBD_REMARKS", "BankRemarks", "bankRemarks", "Remarks", "remarks"],
      load: () => dispatch(getBankList()),
      addFields: [
        { name: "code", label: "Bank Code", required: true, half: true },
        { name: "name", label: "Bank Name", required: true, half: true },
        { name: "shortName", label: "Short Name", half: true },
        { name: "swiftCode", label: "SWIFT Code", half: true },
        { name: "headOffice", label: "Head Office", half: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      updateFields: [
        { name: "code", label: "Bank Code", required: true, half: true },
        { name: "name", label: "Bank Name", required: true, half: true },
        { name: "shortName", label: "Short Name", half: true },
        { name: "swiftCode", label: "SWIFT Code", half: true },
        { name: "headOffice", label: "Head Office", half: true },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      submitAdd: (values) =>
        dispatch(
          addBank({
            p_bankCode: values.code,
            p_bankName: values.name,
            p_shortName: values.shortName || "",
            p_swiftCode: values.swiftCode || "",
            p_headOffice: values.headOffice || "",
            p_bankCreatedBy: currentUser,
            p_bankRemarks: values.remarks || "",
          })
        ),
      submitUpdate: (values, id) =>
        dispatch(
          updateBank({
            p_bankId: id,
            p_bankCode: values.code,
            p_bankName: values.name,
            p_shortName: values.shortName || "",
            p_swiftCode: values.swiftCode || "",
            p_headOffice: values.headOffice || "",
            p_bankUpdatedBy: currentUser,
            p_bankRemarks: values.remarks || "",
          })
        ),
      rowToValues: (row) => ({
        code: getRowCode(row, ["HBD_BANK_CODE", "BankCode", "bankCode"]),
        name: getRowName(row, ["HBD_BANK_NAME", "BankName", "bankName"]),
        shortName: pick(row, ["HBD_SHORT_NAME", "ShortName", "shortName"]),
        swiftCode: pick(row, ["HBD_SWIFT_CODE", "SwiftCode", "swiftCode"]),
        headOffice: pick(row, ["HBD_HEAD_OFFICE", "HeadOffice", "headOffice"]),
        remarks: getRowRemarks(row, ["HBD_REMARKS", "BankRemarks", "bankRemarks"]),
      }),
    },
    {
      key: "branches",
      label: "Bank Branches",
      stateKey: "branch",
      noUpdate: true, // only GetAllBranch + AddBranch were provided, no UpdateBranch yet
      idKeys: ["BranchId", "branchId", "p_branchId"],
      codeKeys: ["BranchCode", "branchCode", "p_branchCode"],
      nameKeys: ["BranchName", "branchName", "p_branchName"],
      remarksKeys: ["BranchRemarks", "branchRemarks", "Remarks", "remarks"],
      load: () => dispatch(getBranchList()),
      addFields: [
        { name: "bankId", label: "Bank", type: "select", options: bankOptions, required: true, half: true },
        { name: "code", label: "Branch Code", required: true, half: true },
        { name: "name", label: "Branch Name", required: true, half: true },
        { name: "address", label: "Branch Address" },
        { name: "isActive", label: "Active", type: "checkbox" },
        { name: "remarks", label: "Remarks", type: "multiline" },
      ],
      updateFields: [],
      validate: (values) => {
        const errs = {};
        if (!values.bankId) errs.bankId = "Select a bank";
        return errs;
      },
      submitAdd: (values) =>
        dispatch(
          addBranch({
            p_bankId: values.bankId,
            p_branchCode: values.code,
            p_branchName: values.name,
            p_branchAddress: values.address || "",
            p_branchCreatedBy: currentUser,
            p_branchIsActive: values.isActive ? "A" : "I",
            p_branchRemarks: values.remarks || "",
          })
        ),
      submitUpdate: () => Promise.resolve(),
      rowToValues: (row) => ({
        bankId: pick(row, ["BankId", "bankId", "p_bankId"]),
        code: getRowCode(row, ["BranchCode", "branchCode"]),
        name: getRowName(row, ["BranchName", "branchName"]),
        address: pick(row, ["HBB_ADDRESS", "BranchAddress", "branchAddress", "Address"]),
        isActive: getRowIsActive(row),
        remarks: getRowRemarks(row, ["BranchRemarks", "branchRemarks"]),
      }),
    },
  ];
};

const EMPTY_VALUES = { code: "", name: "", isActive: true };

const MasterFileMaintenance = () => {
  const tabConfigs = useTabConfigs();
  const bankState = useSelector((s) => s.bank);
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});

  const active = tabConfigs[tab];
  const listState = useSelector((s) => s[active.stateKey]) || { list: [], loading: false, saving: false };

  useEffect(() => {
    tabConfigs.forEach((cfg) => {
      const result = cfg.load();
      if (result && typeof result.catch === "function") result.catch(() => {});
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows = useMemo(
    () =>
      (listState.list || []).map((row) => ({
        _raw: row,
        id: getRowId(row, active.idKeys),
        code: getRowCode(row, active.codeKeys),
        name: getRowName(row, active.nameKeys),
        isActive: getRowIsActive(row),
      })),
    [listState.list, active]
  );

  const filtered = rows.filter(
    (row) =>
      row.name.toLowerCase().includes(search.toLowerCase()) ||
      row.code.toLowerCase().includes(search.toLowerCase())
  );

  const openAddDialog = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormValues({ ...EMPTY_VALUES });
    setErrors({});
    setDialogOpen(true);
  };

  const openEditDialog = (row) => {
    setIsEditing(true);
    setEditingId(row.id);
    setFormValues({ ...active.rowToValues(row._raw), status: row.isActive ? "Active" : "Inactive" });
    setErrors({});
    setDialogOpen(true);
  };

  const handleFieldChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async () => {
    const newErrors = {};
    if (!isEditing || active.addFields.some((f) => f.name === "code")) {
      if (!formValues.code || !formValues.code.trim()) newErrors.code = "Code is required";
    }
    if (!formValues.name || !formValues.name.trim()) newErrors.name = "Name is required";

    const code = (formValues.code || "").trim();

    if (
      ["departments", "locations", "designations", "shifts"].includes(active.key) &&
      code.length !== 3
    ) {
      newErrors.code = "Code must be exactly 3 characters";
    }

    if (active.key === "employeeCategories" && code.length !== 2) {
      newErrors.code = "Employment Type Code must be exactly 2 characters";
    }

    if (typeof active.validate === "function") {
      Object.assign(newErrors, active.validate(formValues));
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      if (isEditing) {
        await active.submitUpdate(formValues, editingId);
        toast.success(`${active.label.slice(0, -1) || active.label} "${formValues.name}" updated.`, {
          autoClose: 2000,
        });
      } else {
        await active.submitAdd(formValues);
        toast.success(`${active.label.slice(0, -1) || active.label} "${formValues.name}" added.`, {
          autoClose: 2000,
        });
      }
      setDialogOpen(false);
      const reload = active.load();
      if (reload && typeof reload.catch === "function") reload.catch(() => {});
    } catch (err) {
      toast.error(
        (err && err.response && err.response.data && (err.response.data.Message || err.response.data.message)) ||
          "Something went wrong while saving.",
        { autoClose: 3000 }
      );
    }
  };

  return (
    <Box>
      <PageHeader
        icon={<FolderCopyIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Master File Maintenance"
        subtitle="Maintain HR master data such as banks, departments, designations, employment types, grades and locations."
      />

      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}>
        <Tabs
          value={tab}
          onChange={(e, v) => {
            setTab(v);
            setSearch("");
          }}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: "1px solid #EAEAEA",
            px: 1,
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 600,
              fontSize: 14,
              color: "#646464",
            },
            "& .Mui-selected": { color: `${PRIMARY} !important` },
            "& .MuiTabs-indicator": { backgroundColor: PRIMARY },
          }}
        >
          {tabConfigs.map((cfg) => (
            <Tab key={cfg.key} label={cfg.label} />
          ))}
        </Tabs>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
          }}
        >
          <TextField
            size="small"
            placeholder={`Search ${active.label.toLowerCase()}...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: "#646464" }} />
                </InputAdornment>
              ),
              sx: { borderRadius: 2 },
            }}
            sx={{ minWidth: 240 }}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openAddDialog}
            sx={{
              backgroundColor: PRIMARY,
              textTransform: "none",
              borderRadius: 2,
              "&:hover": { backgroundColor: "#145016" },
            }}
          >
            Add {active.label.slice(0, -1) || active.label}
          </Button>
        </Box>

        {active.key === "branches" ? (
          <BranchesByBank
            branches={listState.list}
            banks={bankState.list}
            loading={listState.loading}
            search={search}
          />
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F2F7F2" }}>
                  <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Code</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="center">
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {listState.loading && (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                        Loading...
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
                {!listState.loading &&
                  filtered.map((row) => (
                    <TableRow key={row.id || row.code} hover>
                      <TableCell>{row.code}</TableCell>
                      <TableCell>{row.name}</TableCell>
                      <TableCell>
                        <Chip
                          size="small"
                          label={row.isActive ? "Active" : "Inactive"}
                          sx={{
                            backgroundColor: row.isActive ? "#E6F4E6" : "#F5F5F5",
                            color: row.isActive ? PRIMARY : "#8A8A8A",
                            fontWeight: 600,
                          }}
                        />
                      </TableCell>
                      <TableCell align="center">
                        {active.noUpdate ? (
                          <Typography variant="caption" color="#B0B0B0">
                            -
                          </Typography>
                        ) : (
                          <IconButton size="small" onClick={() => openEditDialog(row)}>
                            <EditIcon fontSize="small" sx={{ color: "#646464" }} />
                          </IconButton>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                {!listState.loading && filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                        No records found.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <FormModal
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title={isEditing ? `Edit ${active.label.slice(0, -1) || active.label}` : `Add ${active.label.slice(0, -1) || active.label}`}
        submitLabel={isEditing ? "Save Changes" : "Add"}
        saving={listState.saving}
        values={formValues}
        errors={errors}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        // fields={isEditing ? active.updateFields : active.addFields}
        fields={
          (isEditing ? active.updateFields : active.addFields).map((field) => ({
            ...field,
            disabled: isEditing && field.name === "code" && ["locations", "employeeCategories", "grades", "shifts"].includes(active.key),
          }))
        }
      />
    </Box>
  );
};

export default MasterFileMaintenance;
