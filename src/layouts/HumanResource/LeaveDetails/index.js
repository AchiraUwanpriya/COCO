import { useState } from "react";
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
  Grid,
  MenuItem,
} from "@mui/material";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutline";
import PendingIcon from "@mui/icons-material/PendingActionsOutlined";
import CancelIcon from "@mui/icons-material/CancelOutlined";
import EventNoteIcon from "@mui/icons-material/EventNote";
import { toast } from "react-toastify";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import StatCard from "../../../Components/StatCard/StatCard";
import FormModal from "../../../Components/FormModal/FormModal";
import { EMPLOYEES } from "../../../data/employees";

const PRIMARY = "#1B5C20";

const LEAVE_TYPES = [
  "Annual Leave",
  "Casual Leave",
  "Medical Leave",
  "No Pay Leave",
  "Maternity Leave",
];

const EMPLOYEE_LOOKUP = EMPLOYEES.map((e) => ({ empNo: e.empNo, name: e.name }));

const EMPTY_LEAVE_REQUEST = {
  empNo: "",
  type: "",
  from: "",
  to: "",
};

// ---- Leave requests built from the real employee master ----
// Note: the source spreadsheet doesn't include actual leave transactions,
// so these sample requests are illustrative — replace with real leave
// history once that data / API is available.
const LEAVE_CYCLE = [
  { type: "Annual Leave", from: "2026-07-05", to: "2026-07-07", days: 3, status: "Approved" },
  { type: "Medical Leave", from: "2026-07-01", to: "2026-07-01", days: 1, status: "Approved" },
  { type: "Casual Leave", from: "2026-07-10", to: "2026-07-10", days: 1, status: "Pending" },
  { type: "No Pay Leave", from: "2026-07-15", to: "2026-07-16", days: 2, status: "Rejected" },
];

export const INITIAL_LEAVE_REQUESTS = EMPLOYEES.slice(0, 7).map((e, i) => ({
  id: `LR${2411 + i}`,
  empNo: e.empNo,
  name: e.name,
  ...LEAVE_CYCLE[i % LEAVE_CYCLE.length],
}));

const STATUS_COLOR = {
  Approved: { bg: "#E6F4E6", text: PRIMARY },
  Pending: { bg: "#FFF4E0", text: "#B26A00" },
  Rejected: { bg: "#FBE7E6", text: "#C0392B" },
};

const FILTERS = ["All", "Approved", "Pending", "Rejected"];

const LeaveDetails = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [leaveRequests, setLeaveRequests] = useState(INITIAL_LEAVE_REQUESTS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formValues, setFormValues] = useState(EMPTY_LEAVE_REQUEST);
  const [errors, setErrors] = useState({});

  const filtered = leaveRequests.filter(
    (r) =>
      (filter === "All" || r.status === filter) &&
      [r.empNo, r.name, r.type].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const notify = () =>
    toast.info("This is a demo screen with mockup data.", { autoClose: 2000 });

  const approvedCount = leaveRequests.filter((r) => r.status === "Approved").length;
  const pendingCount = leaveRequests.filter((r) => r.status === "Pending").length;
  const rejectedCount = leaveRequests.filter((r) => r.status === "Rejected").length;

  const openAddDialog = () => {
    setFormValues(EMPTY_LEAVE_REQUEST);
    setErrors({});
    setDialogOpen(true);
  };

  const handleFieldChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const calcDays = (from, to) => {
    const start = new Date(from);
    const end = new Date(to);
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
    return diff > 0 ? diff : 1;
  };

  const handleSubmit = () => {
    const newErrors = {};
    if (!formValues.empNo) newErrors.empNo = "Select an employee";
    if (!formValues.type) newErrors.type = "Select a leave type";
    if (!formValues.from) newErrors.from = "From date is required";
    if (!formValues.to) newErrors.to = "To date is required";
    if (
      formValues.from &&
      formValues.to &&
      new Date(formValues.to) < new Date(formValues.from)
    ) {
      newErrors.to = "To date cannot be before from date";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const employee = EMPLOYEE_LOOKUP.find((e) => e.empNo === formValues.empNo);
    const newRequest = {
      id: `LR${Math.floor(2400 + Math.random() * 599)}`,
      empNo: formValues.empNo,
      name: employee?.name || "",
      type: formValues.type,
      from: formValues.from,
      to: formValues.to,
      days: calcDays(formValues.from, formValues.to),
      status: "Pending",
    };
    setLeaveRequests((prev) => [newRequest, ...prev]);
    setDialogOpen(false);
    toast.success("Leave request submitted.", { autoClose: 2000 });
  };

  return (
    <Box>
      <PageHeader
        icon={<EventBusyIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Leave Details"
        subtitle="Track and manage employee leave requests."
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
            New Leave Request
          </Button>
        }
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<EventNoteIcon />} label="Total Requests" value={leaveRequests.length} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<CheckCircleIcon />} label="Approved" value={approvedCount} color="#2E7D32" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<PendingIcon />} label="Pending" value={pendingCount} color="#B26A00" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<CancelIcon />} label="Rejected" value={rejectedCount} color="#C0392B" />
        </Grid>
      </Grid>

      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, p: 2 }}>
          <TextField
            size="small"
            placeholder="Search by employee or leave type..."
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
            sx={{ flexGrow: 1, minWidth: 240 }}
          />
          <TextField
            select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 160, "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          >
            {FILTERS.map((f) => (
              <MenuItem key={f} value={f}>
                {f}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F2F7F2" }}>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Employee</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Leave Type</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>From</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>To</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="right">
                  Days
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((r) => (
                <TableRow key={r.id} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>
                      {r.name}
                    </Typography>
                    <Typography variant="caption" color="#8A8A8A">
                      {r.empNo}
                    </Typography>
                  </TableCell>
                  <TableCell>{r.type}</TableCell>
                  <TableCell>{r.from}</TableCell>
                  <TableCell>{r.to}</TableCell>
                  <TableCell align="right">{r.days}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={r.status}
                      sx={{
                        backgroundColor: STATUS_COLOR[r.status].bg,
                        color: STATUS_COLOR[r.status].text,
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" onClick={notify}>
                      <VisibilityIcon fontSize="small" sx={{ color: "#646464" }} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                      No leave requests found.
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
        onClose={() => setDialogOpen(false)}
        title="New Leave Request"
        subtitle="New requests are submitted with Pending status for approval."
        submitLabel="Submit Request"
        values={formValues}
        errors={errors}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        fields={[
          {
            name: "empNo",
            label: "Employee",
            type: "select",
            options: EMPLOYEE_LOOKUP.map((e) => ({
              value: e.empNo,
              label: `${e.empNo} - ${e.name}`,
            })),
            required: true,
          },
          {
            name: "type",
            label: "Leave Type",
            type: "select",
            options: LEAVE_TYPES,
            required: true,
          },
          { name: "from", label: "From Date", type: "date", required: true, half: true },
          { name: "to", label: "To Date", type: "date", required: true, half: true },
        ]}
      />
    </Box>
  );
};

export default LeaveDetails;
