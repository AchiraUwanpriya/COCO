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
} from "@mui/material";
import PaymentsIcon from "@mui/icons-material/Payments";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import DownloadIcon from "@mui/icons-material/DownloadOutlined";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import Groups2Icon from "@mui/icons-material/Groups2";
import { toast } from "react-toastify";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import StatCard from "../../../Components/StatCard/StatCard";
import { EMPLOYEES } from "../../../data/employees";

const PRIMARY = "#1B5C20";

const fmt = (n) =>
  n.toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---- Payroll (current month) built from the real employee master ----
// Note: the source spreadsheet does not include actual salary figures, so
// basic pay below is an ESTIMATE derived from grade/designation only —
// replace BASIC_BY_GRADE with real payroll figures before going live.
const BASIC_BY_GRADE = {
  "05 - Manager": 135000,
  "08 - Executive": 75000,
  "09 - Staff": 55000,
};

const PAYROLL = EMPLOYEES.map((e, i) => {
  const basic = BASIC_BY_GRADE[e.grade] || (e.employmentCategory === "Daily Wages" ? 42000 : 50000);
  const allowances = Math.round(basic * 0.15);
  const deductions = Math.round(basic * 0.11);
  const net = basic + allowances - deductions;
  return {
    empNo: e.empNo,
    name: e.name,
    basic,
    allowances,
    deductions,
    net,
    status: i % 5 === 0 ? "Pending" : "Paid",
  };
});

const STATUS_COLOR = {
  Paid: { bg: "#E6F4E6", text: PRIMARY },
  Pending: { bg: "#FFF4E0", text: "#B26A00" },
};

const PayrollDetails = () => {
  const [search, setSearch] = useState("");

  const filtered = PAYROLL.filter((p) =>
    [p.empNo, p.name].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const notify = () =>
    toast.info("This is a demo screen with mockup data.", { autoClose: 2000 });

  const totalNet = PAYROLL.reduce((sum, p) => sum + p.net, 0);
  const totalAllowances = PAYROLL.reduce((sum, p) => sum + p.allowances, 0);
  const totalDeductions = PAYROLL.reduce((sum, p) => sum + p.deductions, 0);

  return (
    <Box>
      <PageHeader
        icon={<PaymentsIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Payroll Details"
        subtitle="Monthly payroll summary for July 2026."
        action={
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            onClick={notify}
            sx={{
              borderColor: PRIMARY,
              color: PRIMARY,
              textTransform: "none",
              borderRadius: 2,
              "&:hover": { borderColor: "#145016", backgroundColor: "#F2F7F2" },
            }}
          >
            Export Payroll
          </Button>
        }
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<Groups2Icon />} label="Employees Paid" value={PAYROLL.length} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            icon={<AccountBalanceWalletIcon />}
            label="Total Net Payroll"
            value={`Rs. ${fmt(totalNet)}`}
            color="#2E7D32"
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            icon={<TrendingUpIcon />}
            label="Total Allowances"
            value={`Rs. ${fmt(totalAllowances)}`}
            color="#1565C0"
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            icon={<TrendingDownIcon />}
            label="Total Deductions"
            value={`Rs. ${fmt(totalDeductions)}`}
            color="#C0392B"
          />
        </Grid>
      </Grid>

      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}>
        <Box sx={{ p: 2 }}>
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
            fullWidth
          />
        </Box>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F2F7F2" }}>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Employee</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="right">
                  Basic Salary
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="right">
                  Allowances
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="right">
                  Deductions
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="right">
                  Net Salary
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.empNo} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>
                      {p.name}
                    </Typography>
                    <Typography variant="caption" color="#8A8A8A">
                      {p.empNo}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">{fmt(p.basic)}</TableCell>
                  <TableCell align="right">{fmt(p.allowances)}</TableCell>
                  <TableCell align="right">{fmt(p.deductions)}</TableCell>
                  <TableCell align="right">
                    <Typography variant="body2" fontWeight={700} color={PRIMARY}>
                      {fmt(p.net)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={p.status}
                      sx={{
                        backgroundColor: STATUS_COLOR[p.status].bg,
                        color: STATUS_COLOR[p.status].text,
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
                      No payroll records found.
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

export default PayrollDetails;
