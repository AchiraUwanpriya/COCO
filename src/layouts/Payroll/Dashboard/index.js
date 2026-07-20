import { Box, Grid, Paper, Typography, LinearProgress } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Groups2Icon from "@mui/icons-material/Groups2";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import StatCard from "../../../Components/StatCard/StatCard";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const PayrollDashboard = () => {
  const { list: preview } = usePayrollEntity("payrollPreview");
  const { list: pending } = usePayrollEntity("pendingPayroll");
  const { list: overtimeSummary } = usePayrollEntity("overtimeSummary");
  const { list: loans } = usePayrollEntity("loanManagement");

  const totalGross = preview.reduce((s, r) => s + r.gross, 0);
  const totalNet = preview.reduce((s, r) => s + r.net, 0);
  const totalDeductions = totalGross - totalNet;
  const totalOvertime = overtimeSummary.reduce((s, r) => s + r.totalAmount, 0);
  const totalLoanBalance = loans.reduce((s, r) => s + r.balance, 0);
  const maxDeptCost = Math.max(1, ...overtimeSummary.map((r) => r.totalAmount));

  return (
    <Box>
      <PageHeader
        icon={<DashboardIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Payroll Dashboard"
        subtitle="Live overview of the current payroll cycle for July 2026."
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<Groups2Icon />} label="Employees in Payroll" value={preview.length} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            icon={<AccountBalanceWalletIcon />}
            label="Total Net Payroll"
            value={fmtRs(totalNet)}
            color="#2E7D32"
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            icon={<TrendingDownIcon />}
            label="Total Deductions"
            value={fmtRs(totalDeductions)}
            color="#C0392B"
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            icon={<PendingActionsIcon />}
            label="Batches Pending Approval"
            value={pending.length}
            color="#B26A00"
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} md={7}>
          <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #EAEAEA" }}>
            <Typography variant="subtitle1" fontWeight={700} color={PRIMARY} sx={{ mb: 2 }}>
              Overtime Cost by Department
            </Typography>
            {overtimeSummary.map((row) => (
              <Box key={row.id} sx={{ mb: 2 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                  <Typography variant="body2">{row.department}</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {fmtRs(row.totalAmount)}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={(row.totalAmount / maxDeptCost) * 100}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: "#F2F2F2",
                    "& .MuiLinearProgress-bar": { backgroundColor: PRIMARY },
                  }}
                />
              </Box>
            ))}
            <Typography variant="caption" color="#8A8A8A">
              Total overtime this period: {fmtRs(totalOvertime)}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #EAEAEA", height: "100%" }}>
            <Typography variant="subtitle1" fontWeight={700} color={PRIMARY} sx={{ mb: 2 }}>
              Payroll Analytics
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2" color="#646464">Total Gross Payroll</Typography>
                <Typography variant="body2" fontWeight={700}>{fmtRs(totalGross)}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2" color="#646464">Total Net Payroll</Typography>
                <Typography variant="body2" fontWeight={700} color={PRIMARY}>{fmtRs(totalNet)}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2" color="#646464">Outstanding Loan Balances</Typography>
                <Typography variant="body2" fontWeight={700}>{fmtRs(totalLoanBalance)}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2" color="#646464">Overtime Cost</Typography>
                <Typography variant="body2" fontWeight={700}>{fmtRs(totalOvertime)}</Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="body2" color="#646464">Batches Awaiting Approval</Typography>
                <Typography variant="body2" fontWeight={700} color="#B26A00">{pending.length}</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PayrollDashboard;
