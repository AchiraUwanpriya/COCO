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
  IconButton,
  TextField,
  InputAdornment,
  Grid,
  MenuItem,
} from "@mui/material";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import PercentIcon from "@mui/icons-material/Percent";
import { toast } from "react-toastify";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import StatCard from "../../../Components/StatCard/StatCard";
import { EMPLOYEES } from "../../../data/employees";

const PRIMARY = "#1B5C20";

const TODAY = new Date().toISOString().slice(0, 10);

// ---- Attendance (today) built from the real employee master ----
// Note: the source spreadsheet only has employee master data, not daily
// clock-in/out records, so time-in/out/status here are illustrative
// placeholders cycling through employees — wire this up to the real
// biometric/attendance feed when available.
const CYCLE = [
  { in: "07:58 AM", out: "05:02 PM", status: "Present" },
  { in: "08:26 AM", out: "05:10 PM", status: "Late" },
  { in: "08:00 AM", out: "05:05 PM", status: "Present" },
  { in: "-", out: "-", status: "On Leave" },
];

export const ATTENDANCE = EMPLOYEES.map((e, i) => ({
  empNo: e.empNo,
  name: e.name,
  date: TODAY,
  ...CYCLE[i % CYCLE.length],
}));

const STATUS_COLOR = {
  Present: { bg: "#E6F4E6", text: PRIMARY },
  Late: { bg: "#FFF4E0", text: "#B26A00" },
  Absent: { bg: "#FBE7E6", text: "#C0392B" },
  "On Leave": { bg: "#EAF1FB", text: "#1565C0" },
};

const FILTERS = ["All", "Present", "Late", "Absent", "On Leave"];

const AttendanceDetails = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filtered = ATTENDANCE.filter(
    (a) =>
      (filter === "All" || a.status === filter) &&
      [a.empNo, a.name].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const notify = () =>
    toast.info("This is a demo screen with mockup data.", { autoClose: 2000 });

  const presentCount = ATTENDANCE.filter((a) => a.status === "Present").length;
  const lateCount = ATTENDANCE.filter((a) => a.status === "Late").length;
  const absentCount = ATTENDANCE.filter((a) => a.status === "Absent").length;
  const attendanceRate = Math.round(
    ((presentCount + lateCount) / ATTENDANCE.length) * 100
  );

  return (
    <Box>
      <PageHeader
        icon={<FactCheckIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Attendance Details"
        subtitle="Daily attendance overview across all departments."
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<HowToRegIcon />} label="Present Today" value={presentCount} color="#2E7D32" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<WatchLaterIcon />} label="Late Arrivals" value={lateCount} color="#B26A00" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<PersonOffIcon />} label="Absent" value={absentCount} color="#C0392B" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<PercentIcon />} label="Attendance Rate" value={`${attendanceRate}%`} color="#1565C0" />
        </Grid>
      </Grid>

      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, p: 2 }}>
          <TextField
            size="small"
            placeholder="Search by employee name or number..."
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
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Date</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Time In</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Time Out</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((a) => (
                <TableRow key={a.empNo} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>
                      {a.name}
                    </Typography>
                    <Typography variant="caption" color="#8A8A8A">
                      {a.empNo}
                    </Typography>
                  </TableCell>
                  <TableCell>{a.date}</TableCell>
                  <TableCell>{a.in}</TableCell>
                  <TableCell>{a.out}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={a.status}
                      sx={{
                        backgroundColor: STATUS_COLOR[a.status].bg,
                        color: STATUS_COLOR[a.status].text,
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
                  <TableCell colSpan={6} align="center">
                    <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                      No attendance records found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default AttendanceDetails;
