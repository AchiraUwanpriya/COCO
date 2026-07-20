import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Box,
  Paper,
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
  Avatar,
  Grid,
  MenuItem,
} from "@mui/material";
import BadgeIcon from "@mui/icons-material/Badge";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import GroupsIcon from "@mui/icons-material/Groups";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import ApartmentIcon from "@mui/icons-material/Apartment";
import { toast } from "react-toastify";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import StatCard from "../../../Components/StatCard/StatCard";
import FormModal from "../../../Components/FormModal/FormModal";
import EmployeeProfileDialog from "../../../Components/EmployeeProfileDialog/EmployeeProfileDialog";

import { getEmployeeList, addEmployee, updateEmployee } from "../../../action/Employee";
import { getDepartmentList } from "../../../action/Department";
import { getDesignationList } from "../../../action/Designation";
import { getEmployeeCategoryList } from "../../../action/EmployeeCategory";
import { getGradeList } from "../../../action/Grade";
import { getLocationList } from "../../../action/Location";
import { getShiftList } from "../../../action/Shift";
import { getBankList } from "../../../action/Bank";

import { toSelectOptions, toCodeMap, getCurrentServiceNo } from "../../../utils/masterDataUtils";
import {
  mapEmployeeRow,
  buildLookups,
  buildEmployeePayload,
  employeeRowToFormValues,
  EMPTY_EMPLOYEE_FORM,
} from "../../../utils/employeeMapper";
import { getBankBranchList } from "../../../action/BankBranch";

const PRIMARY = "#1B5C20";

const STATUS_COLOR = {
  Active: { bg: "#E6F4E6", text: PRIMARY },
  Inactive: { bg: "#F5F5F5", text: "#8A8A8A" },
};

// Fields without a dedicated master GET API yet - kept as simple fixed
// options so the form works end to end. Swap `options` for a redux list the
// same way Department/Designation/etc. are wired below once an API exists.
const TITLES = ["Mr", "Mrs", "Ms", "Miss", "Dr", "Rev"];
const GENDERS = [
  { value: "M", label: "Male" },
  { value: "F", label: "Female" },
];
const MARITAL_STATUSES = [
  { value: "S", label: "Single" },
  { value: "M", label: "Married" },
  { value: "D", label: "Divorced" },
  { value: "W", label: "Widowed" },
];
const RELIGIONS = [
  { value: "B", label: "Buddhist" },
  { value: "C", label: "Christian" },
  { value: "H", label: "Hindu" },
  { value: "I", label: "Islam" },
  { value: "O", label: "Other" },
];
const NATIONALITIES = [
  { value: "S", label: "Sri Lankan" },
  { value: "O", label: "Other" },
];
const BLOOD_GROUPS = [
  { value: 1, label: "A+" },
  { value: 2, label: "A-" },
  { value: 3, label: "B+" },
  { value: 4, label: "B-" },
  { value: 5, label: "AB+" },
  { value: 6, label: "AB-" },
  { value: 7, label: "O+" },
  { value: 8, label: "O-" },
];
const STATUS_OPTIONS = ["Active", "Inactive"];

// Simple, dependency-free validators for the form fields below.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_RE = /^[0-9+\-\s()]{7,15}$/;
const NIC_RE = /^([0-9]{9}[vVxX]|[0-9]{12})$/;

const EmployeeDetails = () => {
  const dispatch = useDispatch();

  const employeeState = useSelector((s) => s.employee);
  const departmentState = useSelector((s) => s.department);
  const designationState = useSelector((s) => s.designation);
  const categoryState = useSelector((s) => s.employeeCategory);
  const gradeState = useSelector((s) => s.grade);
  const locationState = useSelector((s) => s.location);
  const shiftState = useSelector((s) => s.shift);
  const bankState = useSelector((s) => s.bank);
  const bankBranchState = useSelector((s) => s.bankBranch);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFiler] = useState("");

  const [shiftFilter, setShiftFilter] = useState("");
  const [designationFilter, setDesignationFilter] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formValues, setFormValues] = useState(EMPTY_EMPLOYEE_FORM);
  const [errors, setErrors] = useState({});
  const [viewEmployee, setViewEmployee] = useState(null);

  const [isViewing, setIsViewing] = useState(false);

  const loadEmployees = () => dispatch(getEmployeeList()).catch(() => {});

  useEffect(() => {
    loadEmployees();
    dispatch(getDepartmentList()).catch(() => {});
    dispatch(getDesignationList()).catch(() => {});
    dispatch(getEmployeeCategoryList()).catch(() => {});
    dispatch(getGradeList()).catch(() => {});
    dispatch(getLocationList()).catch(() => {});
    dispatch(getShiftList()).catch(() => {});
    dispatch(getBankList()).catch(() => {});
    dispatch(getBankBranchList()).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lookups = useMemo(
    () =>
      buildLookups({
        departments: departmentState.list,
        designations: designationState.list,
        grades: gradeState.list,
        locations: locationState.list,
        categories: categoryState.list,
        shifts: shiftState.list,
        banks: bankState.list,
        branches: bankBranchState.list,
      }),
    [departmentState.list, designationState.list, gradeState.list, locationState.list, categoryState.list, shiftState.list, bankState.list, bankBranchState.list]
  );

  const codeMaps = useMemo(
    () => ({
      gender: toCodeMap(GENDERS),
      maritalStatus: toCodeMap(MARITAL_STATUSES),
      religion: toCodeMap(RELIGIONS),
      nationality: toCodeMap(NATIONALITIES),
      bloodGroup: toCodeMap(BLOOD_GROUPS),
    }),
    []
  );

  const employees = useMemo(
    () => (employeeState.list || []).map((row) => mapEmployeeRow(row, lookups, codeMaps)),
    [employeeState.list, lookups, codeMaps]
  );

  const bankOptions = useMemo(
    () => 
      toSelectOptions(
        bankState.list,
        ["HBD_BANK_ID", "BankID", "bankId"],
        ["HBD_BANK_NAME", "BankName", "bankName"]
      ),
    [bankState.list]
  );

  const branchOptions = useMemo(() => {
    return (bankBranchState.list || [])
      .filter(
        (b) => !formValues.bankId || Number(b.HBB_BANK_ID) === Number(formValues.bankId)
      )
      .map((b) => ({
        value: b.HBB_BRANCH_ID,
        label: `${b.HBB_BRANCH_NAME} (${b.HBB_BRANCH_CODE})`,
      }))
  }, [bankBranchState.list, formValues.bankId]);

  // Second pass: resolve "Reporting To" from the reporting employee's id to
  // their name, now that the full employee list is available.
  const employeesDisplay = useMemo(() => {
    const byId = {};
    employees.forEach((e) => {
      byId[e.id] = e;
    });
    return employees.map((e) => ({
      ...e,
      reportingTo: (byId[e.reportingStaffId] && byId[e.reportingStaffId].name) || "-",
      reportingStaffNo: (byId[e.reportingStaffId] && byId[e.reportingStaffId].empNo) || "-",
    }));
  }, [employees]);

  const departmentOptions = useMemo(
    () => toSelectOptions(departmentState.list, ["DepartmentId", "departmentId"], ["DepartmentName", "departmentName"]),
    [departmentState.list]
  );
  const designationOptions = useMemo(
    () => toSelectOptions(designationState.list, ["DesignationId", "designationId"], ["DesignationName", "designationName"]),
    [designationState.list]
  );
  const gradeOptions = useMemo(
    () => toSelectOptions(gradeState.list, ["GradeId", "gradeId"], ["GradeName", "gradeName"]),
    [gradeState.list]
  );
  const locationOptions = useMemo(
    () => toSelectOptions(locationState.list, ["LocationId", "locationId"], ["LocationName", "locationName"]),
    [locationState.list]
  );
  const categoryOptions = useMemo(
    () => toSelectOptions(categoryState.list, ["CategoryId", "categoryId"], ["CategoryName", "categoryName"]),
    [categoryState.list]
  );
  const shiftOptions = useMemo(
    () => toSelectOptions(shiftState.list, ["ShiftId", "shiftId"], ["ShiftName", "shiftName"]),
    [shiftState.list]
  );
  const reportingEmployeeOptions = useMemo(
    () => employeesDisplay.map((e) => ({ value: e.id, label: `${e.name} (${e.empNo})` })),
    [employeesDisplay]
  );

  // const filtered = employeesDisplay.filter((e) =>
  //   [e.empNo, e.name, e.designation, e.department, e.location, e.nic]
  //     .join(" ")
  //     .toLowerCase()
  //     .includes(search.toLowerCase())
  // );

  const filtered = employeesDisplay.filter((e) => {
    const matchesSearch = [
      e.empNo, e.name, e.designation, e.department, e.location, e.nic,
    ]
    .join(" ")
    .toLowerCase()
    .includes(search.toLowerCase());

    const matchesStatus = !statusFilter || e.status === statusFilter;
    const matchesShift = !shiftFilter || e.shift === shiftFilter;
    const matchesDesignation = !designationFilter || e.designation === designationFilter;
    const matchesGrade = !gradeFilter || e.grade === gradeFilter;
    const matchesCategory = !categoryFilter || e.employmentCategory === categoryFilter;

    return (matchesSearch && matchesStatus && matchesShift && matchesDesignation && matchesGrade && matchesCategory);
  })

  const activeCount = employeesDisplay.filter((e) => e.status === "Active").length;
  const onLeaveCount = employeesDisplay.filter((e) => e.status === "Inactive").length;
  const deptCount = new Set(employeesDisplay.map((e) => e.department)).size;

  const openAddDialog = () => {
    setIsEditing(false);
    setIsViewing(false);
    setEditingId(null);
    setFormValues(EMPTY_EMPLOYEE_FORM);
    setErrors({});
    setDialogOpen(true);
  };

  const openEditDialog = (row) => {
    setIsEditing(true);
    setIsViewing(false);
    setEditingId(row.id);
    setFormValues(employeeRowToFormValues(row));
    setErrors({});
    setDialogOpen(true);
  };

  const handleFieldChange = (name, value) => {
    setFormValues((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === "bankId") {
        updated.branchId = "";
      }

      return updated;
    });

    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async () => {
    const newErrors = {};
    if (!formValues.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formValues.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formValues.serviceNo.trim()) newErrors.serviceNo = "Service No is required";
    if (!formValues.designationId) newErrors.designationId = "Select a designation";
    // if (!formValues.departmentId) newErrors.departmentId = "Select a department";
    if (!formValues.dateOfJoining) newErrors.dateOfJoining = "Join date is required";
    // if (!formValues.mobileNo.trim()) {
    //   newErrors.mobileNo = "Mobile number is required";
    // } else if (!MOBILE_RE.test(formValues.mobileNo.trim())) {
    //   newErrors.mobileNo = "Enter a valid mobile number";
    // }

    // if (formValues.mobileNo.trim() && !MOBILE_RE.test(formValues.mobileNo.trim())) {
    //   newErrors.mobileNo = "Enter a valid mobile number";
    // }

    if (formValues.homeNo && !MOBILE_RE.test(formValues.homeNo.trim())) {
      newErrors.homeNo = "Enter a valid phone number";
    }
    if (formValues.officeNo && !MOBILE_RE.test(formValues.officeNo.trim())) {
      newErrors.officeNo = "Enter a valid phone number";
    }
    if (formValues.nicNo && !NIC_RE.test(formValues.nicNo.trim())) {
      newErrors.nicNo = "Enter a valid NIC (9 digits + V/X, or 12 digits)";
    }
    if (formValues.personalEmail && !EMAIL_RE.test(formValues.personalEmail.trim())) {
      newErrors.personalEmail = "Enter a valid email address";
    }
    if (formValues.companyEmail && !EMAIL_RE.test(formValues.companyEmail.trim())) {
      newErrors.companyEmail = "Enter a valid email address";
    }
    if (formValues.dateOfBirth && formValues.dateOfJoining && formValues.dateOfBirth >= formValues.dateOfJoining) {
      newErrors.dateOfJoining = "Join date must be after date of birth";
    }
    if (formValues.confirmationDate && formValues.dateOfJoining && formValues.confirmationDate < formValues.dateOfJoining) {
      newErrors.confirmationDate = "Confirmation date can't be before the join date";
    }
    if (formValues.noticePeriodDays && (isNaN(Number(formValues.noticePeriodDays)) || Number(formValues.noticePeriodDays) < 0)) {
      newErrors.noticePeriodDays = "Enter a valid number of days";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const reportName =
      formValues.reportName.trim() ||
      [formValues.firstName, formValues.middleName, formValues.lastName].filter(Boolean).join(" ");

    // const payload = buildEmployeePayload(
    //   { ...formValues, reportName },
    //   { isUpdate: isEditing, employeeId: editingId, currentUser: getCurrentServiceNo() }
    // );

    try {
      if (isEditing) {
        // const payload = buildEmployeePayload(
        //   { ...formValues, reportName },
        //   { isUpdate: true, employeeId: editingId, currentUser: getCurrentServiceNo() }
        // )
        // await dispatch(updateEmployee(payload));

        const result = await dispatch(
          updateEmployee({ ...formValues, reportName, currentUser: getCurrentServiceNo() }, editingId)
        );
        toast.success(`Employee ${reportName} updated.`, { autoClose: 2000 });

        if (result && result.warnings && result.warnings.length > 0) {
          result.warnings.forEach((w) => toast.warn(w, { autoClose: 6000 }));
        }
      } else {
        const result = await dispatch(
          addEmployee({ ...formValues, reportName, currentUser: getCurrentServiceNo() })
        );
        toast.success(`Employee ${reportName} added.`, { autoClose: 2000 });

        if (result && result.warnings && result.warnings.length > 0) {
          result.warnings.forEach((w) => toast.warn(w, { autoClose: 6000 }));
        }
        // await dispatch(addEmployee(payload));
        // toast.success(`Employee ${reportName} added.`, { autoClose: 2000 });
      }
      setDialogOpen(false);
      loadEmployees();
    } catch (err) {
      toast.error(
        (err && err.response && err.response.data && (err.response.data.Message || err.response.data.message)) ||
          "Something went wrong while saving the employee.",
        { autoClose: 3000 }
      );
    }
  };

  return (
    <Box>
      <PageHeader
        icon={<BadgeIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Employee Details"
        subtitle="Ceylon Coco Infresh (Pvt) Ltd — employee master records."
        action={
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
            Add Employee
          </Button>
        }
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={4}>
          <StatCard icon={<GroupsIcon />} label="Total Employees" value={employees.length} />
        </Grid>
        <Grid item xs={6} sm={4}>
          <StatCard icon={<HowToRegIcon />} label="Active" value={activeCount} color="#2E7D32" />
        </Grid>
        <Grid item xs={6} sm={4}>
          <StatCard icon={<PersonOffIcon />} label="Inactive" value={onLeaveCount} color="#B26A00" />
        </Grid>
        {/* <Grid item xs={6} sm={3}>
          <StatCard icon={<ApartmentIcon />} label="Departments" value={deptCount} color="#1565C0" />
        </Grid> */}
      </Grid>

      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}>
        {/* <Box sx={{ p: 2 }}>
          <TextField
            size="small"
            placeholder="Search by name, staff id, NIC, designation or department..."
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
            fullWidth
          />
        </Box> */}

        <Box
          sx={{
            p: 2,
            display: "flex",
            gap: 2,
            alignItems: "center",
          }}
        >
          <TextField 
            size="small"
            placeholder="Search by name, staff id, NIC, designation or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: "#646464" }} />
                </InputAdornment>
              ),
              sx: { borderRadius: 2 }
            }}
            sx={{ flex: 1 }}
          />

          <TextField
            select
            size="small"
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFiler(e.target.value)}
            sx={{ width: 170 }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </TextField>
        </Box>

        <Box 
          sx={{
            px: 2,
            pb: 2,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md:"repeat(4, 1fr)",
            },
            gap: 2,
          }}
        >
          <TextField 
            select
            size="small"
            label="Shift"
            value={shiftFilter}
            onChange={(e) => setShiftFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {shiftOptions.map(option => (
              <MenuItem key={option.value} value={option.label}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField 
            select
            size="small"
            label="Designation"
            value={designationFilter}
            onChange={(e) => setDesignationFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {designationOptions.map(option => (
              <MenuItem key={option.value} value={option.label}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField 
            select
            size="small"
            label="Grade"
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {gradeOptions.map(option => (
              <MenuItem key={option.value} value={option.label}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>

          <TextField 
            select
            size="small"
            label="Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="">All</MenuItem>
            {categoryOptions.map(option => (
              <MenuItem key={option.value} value={option.label}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F2F7F2" }}>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Employee</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Staff Id</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Designation</TableCell>
                {/* <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Department</TableCell> */}
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Join Date</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Contact</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {employeeState.loading && (
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                      Loading employees...
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
              {!employeeState.loading &&
                filtered.map((e) => (
                  <TableRow key={e.id || e.empNo} hover>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                        <Avatar sx={{ width: 30, height: 30, fontSize: 13, bgcolor: PRIMARY }}>
                          {(e.name || "?").split(" ").pop().charAt(0)}
                        </Avatar>
                        <Typography variant="body2"  /* fontWeight={600} */ noWrap>
                          {e.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{e.empNo}</TableCell>
                    <TableCell>{e.designation}</TableCell>
                    {/* <TableCell>{e.department}</TableCell> */}
                    <TableCell>{e.employmentCategory || "-"}</TableCell>
                    <TableCell>{e.joinDate}</TableCell>
                    <TableCell>{e.contact || e.mobile}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={e.status}
                        sx={{
                          backgroundColor: (STATUS_COLOR[e.status] || STATUS_COLOR.Active).bg,
                          color: (STATUS_COLOR[e.status] || STATUS_COLOR.Active).text,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <IconButton 
                        size="small" 
                        // onClick={() => setViewEmployee(e)}
                        onClick={() => {
                          setFormValues(employeeRowToFormValues(e));
                          setEditingId(e.id);
                          setIsEditing(false);
                          setIsViewing(true);
                          setErrors({});
                          setDialogOpen(true);
                        }}
                      >
                        <VisibilityIcon fontSize="small" sx={{ color: "#646464" }} />
                      </IconButton>
                      <IconButton size="small" onClick={() => openEditDialog(e)}>
                        <EditIcon fontSize="small" sx={{ color: "#646464" }} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              {!employeeState.loading && filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                      No employees found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <FormModal
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setIsViewing(false);
        }}
        title={isViewing ? "Employee Details" : isEditing ? "Edit Employee" : "Add Employee"}
        subtitle={isViewing ? `Viewing ${formValues.serviceNo}` : isEditing ? `Updating staff id ${formValues.serviceNo}.` : "Fill in the new employee's master details."}
        submitLabel={isEditing ? "Save Changes" : "Add Employee"}
        saving={employeeState.saving}
        maxWidth="md"
        values={formValues}
        errors={errors}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}

        readOnly={isViewing}

        fields={[
          { type: "section", label: "Identification" },
          { name: "serviceNo", label: "Staff ID", required: true, half: true, disabled: isEditing, },
          { name: "epfNo", label: "EPF No", half: true },
          // { name: "etfNo", label: "ETF No", half: true },
          { name: "nicNo", label: "NIC No", half: true },
          // { name: "passportNo", label: "Passport No", half: true },

          { type: "section", label: "Personal Details" },
          { name: "title", label: "Title", type: "select", options: TITLES, half: true },
          { name: "gender", label: "Gender", type: "select", options: GENDERS, half: true },
          { name: "firstName", label: "First Name", required: true, half: true },
          { name: "middleName", label: "Middle Name", half: true },
          { name: "lastName", label: "Last Name", required: true, half: true },
          { name: "initials", label: "Initials", half: true },
          { name: "reportName", label: "Report Name (auto if left blank)", half: true },
          { name: "dateOfBirth", label: "Date of Birth", type: "date", half: true },
          { name: "maritalStatus", label: "Marital Status", type: "select", options: MARITAL_STATUSES, half: true },
          { name: "religion", label: "Religion", type: "select", options: RELIGIONS, half: true },
          // { name: "nationality", label: "Nationality", type: "select", options: NATIONALITIES, half: true },
          // { name: "bloodGroup", label: "Blood Group", type: "select", options: BLOOD_GROUPS, half: true },

          { type: "section", label: "Contact Details" },
          { name: "mobileNo", label: "Mobile No", /* required: true, */ half: true },
          // { name: "homeNo", label: "Home No", half: true },
          // { name: "officeNo", label: "Office No", half: true },
          // { name: "personalEmail", label: "Personal Email", half: true },
          { name: "companyEmail", label: "Company Email", half: true },
          { name: "altContactName", label: "Emergency Contact Name", /* required: true, */ half: true },
          { name: "altContactRelationship", label: "Emergency Contact Relationship", half: true },
          { name: "altContactNumber", label: "Emergency Contact Number", half: true },

          { type: "section", label: "Permanent Address Details" },
          { name: "permanentAddressLine1", label: "Address Line 1", half: true },
          { name: "permanentAddressLine2", label: "Address Line 2", half: true },
          { name: "permanentAddressLine3", label: "Address Line 3", half: true },
          { name: "permanentAddressCity", label: "City", half: true },
          // { name: "postalCode", label: "Postal Code", half: true },

          { type: "section", label: "Current Address Details" },
          { name: "currentAddressLine1", label: "Address Line 1", half: true },
          { name: "currentAddressLine2", label: "Address Line 2", half: true },
          { name: "currentAddressLine3", label: "Address Line 3", half: true },
          { name: "currentAddressCity", label: "City", half: true },

          { type: "section", label: "Employment Details" },
          // { name: "departmentId", label: "Department", type: "select", options: departmentOptions, required: true, half: true },
          { name: "designationId", label: "Designation", type: "select", options: designationOptions, required: true, half: true },
          { name: "locationId", label: "Location", type: "select", options: locationOptions, half: true },
          { name: "gradeId", label: "Grade", type: "select", options: gradeOptions, half: true },
          { name: "employmentCategoryId", label: "Employment Category", type: "select", options: categoryOptions, half: true },
          { name: "shiftId", label: "Shift", type: "select", options: shiftOptions, half: true },
          { name: "dateOfJoining", label: "Date of Joining", type: "date", required: true, half: true },
          // { name: "confirmationDate", label: "Confirmation Date", type: "date", half: true },
          { name: "noticePeriodDays", label: "Notice Period (days)", type: "number", half: true },
          { name: "totalExperience", label: "Total Experience", half: true },
          { name: "reportingEmployeeId", label: "Reporting Employee", type: "select", options: reportingEmployeeOptions, half: true },
          { name: "costCenter", label: "Cost Center", half: true },
          { name: "group", label: "Group", half: true },

          { type: "section", label: "Educational Qualifications" },
          { name: "nonTechnicalQualification", label: "Non-Technical Highest Qualification", half: true },
          { name: "professionalQualification", label: "Professional Highest Qualification", half: true },
          { name: "technicalQualification", label: "Technical Highest Qualification", half: true },

          { type: "section", label: "Bank Details" },
          { name: "bankId", label: "Bank", type: "select", options: bankOptions, half: true },
          // { name: "branchId", label: "Branch", half: true },
          { name: "branchId", label: "Branch", type: "select", options: branchOptions, half: true },
          // { name: "accountName", label: "Account Name", half: true },
          { name: "accountNumber", label: "Account Number", half: true },
          // { name: "accountType", label: "Account Type", half: true },

          ...(isEditing
            ? [{ name: "status", label: "Status", type: "select", options: STATUS_OPTIONS, half: true }]
            : []),
          ...(isEditing ? [{ name: "isSystemUser", label: "Is System User", type: "checkbox" }] : []),
          { name: "remarks", label: "Remarks", type: "multiline" },
        ]}
      />

      {/* <EmployeeProfileDialog
        open={Boolean(viewEmployee)}
        onClose={() => setViewEmployee(null)}
        employee={viewEmployee}
      /> */}
    </Box>
  );
};

export default EmployeeDetails;
