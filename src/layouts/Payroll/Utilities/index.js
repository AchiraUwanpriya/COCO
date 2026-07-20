import { useState } from "react";
import { Box, Grid, Paper, Typography, Switch, Button } from "@mui/material";
import BuildIcon from "@mui/icons-material/Build";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ReplayIcon from "@mui/icons-material/Replay";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DownloadIcon from "@mui/icons-material/DownloadOutlined";
import HistoryIcon from "@mui/icons-material/History";
import { toast } from "react-toastify";
import TabbedPage from "../../../Components/TabbedPage/TabbedPage";
import DataTable from "../../../Components/DataTable/DataTable";
import StatusChip from "../../../Components/StatusChip/StatusChip";
import usePayrollEntity from "../../../utils/usePayrollEntity";

const PRIMARY = "#1B5C20";

const ActionsTab = () => {
  const [locked, setLocked] = useState(false);

  const importTargets = ["Salary Components", "Overtime", "Allowances", "Deductions"];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #EAEAEA" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <LockOutlinedIcon sx={{ color: PRIMARY }} />
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>
                Payroll Lock / Unlock
              </Typography>
              <Typography variant="body2" color="#646464">
                {locked
                  ? "The current payroll period is locked. No further edits are allowed."
                  : "The current payroll period is open for edits."}
              </Typography>
            </Box>
          </Box>
          <Switch
            checked={locked}
            onChange={(e) => {
              setLocked(e.target.checked);
              toast.info(e.target.checked ? "Payroll period locked." : "Payroll period unlocked.", {
                autoClose: 1800,
              });
            }}
            sx={{ "& .Mui-checked": { color: PRIMARY }, "& .Mui-checked + .MuiSwitch-track": { backgroundColor: PRIMARY } }}
          />
        </Box>
      </Paper>

      <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #EAEAEA" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <ReplayIcon sx={{ color: PRIMARY }} />
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>
                Reprocess Payroll
              </Typography>
              <Typography variant="body2" color="#646464">
                Re-run calculations for the current period after a correction.
              </Typography>
            </Box>
          </Box>
          <Button
            variant="outlined"
            onClick={() => toast.success("Payroll reprocessing started.", { autoClose: 2000 })}
            sx={{ textTransform: "none", borderColor: PRIMARY, color: PRIMARY, borderRadius: 2 }}
          >
            Reprocess
          </Button>
        </Box>
      </Paper>

      <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #EAEAEA" }}>
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1.5 }}>
          Import Data
        </Typography>
        <Grid container spacing={1.5}>
          {importTargets.map((target) => (
            <Grid item xs={12} sm={6} key={target}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<UploadFileIcon />}
                onClick={() => toast.info(`Import ${target} (demo).`, { autoClose: 2000 })}
                sx={{ textTransform: "none", justifyContent: "flex-start", borderColor: "#EAEAEA", color: "#333", borderRadius: 2 }}
              >
                Import {target}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #EAEAEA" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <DownloadIcon sx={{ color: PRIMARY }} />
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>
                Export Payroll Data
              </Typography>
              <Typography variant="body2" color="#646464">
                Export the full payroll dataset for the current period.
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            onClick={() => toast.info("Exporting payroll data (demo).", { autoClose: 2000 })}
            sx={{ backgroundColor: PRIMARY, textTransform: "none", borderRadius: 2, "&:hover": { backgroundColor: "#145016" } }}
          >
            Export
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

const AuditLogsTab = () => {
  const { list, loading } = usePayrollEntity("auditLogs");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["action", "performedBy", "module"]}
      searchPlaceholder="Search audit logs..."
      columns={[
        { key: "action", label: "Action" },
        { key: "module", label: "Module" },
        { key: "performedBy", label: "Performed By" },
        { key: "timestamp", label: "Timestamp" },
      ]}
    />
  );
};

const ImportExportLogTab = () => {
  const { list, loading } = usePayrollEntity("importExportLogs");
  return (
    <DataTable
      loading={loading}
      rows={list}
      searchKeys={["type", "target", "fileName"]}
      searchPlaceholder="Search import/export history..."
      columns={[
        { key: "type", label: "Type" },
        { key: "target", label: "Target" },
        { key: "fileName", label: "File" },
        { key: "date", label: "Date" },
        { key: "status", label: "Status", render: (r) => <StatusChip status={r.status} /> },
      ]}
    />
  );
};

const Utilities = () => {
  const tabs = [
    { key: "actions", label: "Utility Actions", icon: <BuildIcon />, content: <ActionsTab /> },
    { key: "audit", label: "Audit Logs", icon: <HistoryIcon />, content: <AuditLogsTab /> },
    { key: "importExport", label: "Import / Export History", icon: <UploadFileIcon />, content: <ImportExportLogTab /> },
  ];

  return (
    <TabbedPage
      icon={<BuildIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
      title="Utilities"
      subtitle="Lock periods, reprocess payroll, review audit logs and manage bulk import/export."
      tabs={tabs}
    />
  );
};

export default Utilities;
