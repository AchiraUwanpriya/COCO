import { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Button,
} from "@mui/material";
import AssessmentIcon from "@mui/icons-material/Assessment";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/DownloadOutlined";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { toast } from "react-toastify";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import DataTable from "../../../Components/DataTable/DataTable";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { PAYROLL_REPORT_CATALOGUE } from "../../../data/payrollMockData";

const PRIMARY = "#1B5C20";

// Builds table columns on the fly from the shape of the first row so one
// generic viewer can preview any of the report's underlying entities.
const toTitleCase = (key) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();

const ReportPreview = ({ entityKey }) => {
  const { list, loading } = usePayrollEntity(entityKey);
  const sample = list[0] || {};
  const columns = Object.keys(sample)
    .filter((k) => k !== "id")
    .slice(0, 7)
    .map((k) => ({ key: k, label: toTitleCase(k) }));

  return (
    <DataTable
      loading={loading}
      rows={list}
      columns={columns}
      searchKeys={columns.map((c) => c.key)}
      searchPlaceholder="Search this report..."
      pageSize={6}
      emptyMessage="No data available for this report yet."
    />
  );
};

const Reports = () => {
  const [openReport, setOpenReport] = useState(null);

  return (
    <Box>
      <PageHeader
        icon={<AssessmentIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Payroll Reports"
        subtitle="Statutory and management reports generated from the payroll module."
      />

      <Grid container spacing={2}>
        {PAYROLL_REPORT_CATALOGUE.map((report) => (
          <Grid item xs={12} sm={6} md={4} key={report.id}>
            <Paper
              elevation={0}
              onClick={() => setOpenReport(report)}
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: "1px solid #EAEAEA",
                cursor: "pointer",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "border-color 0.15s ease, box-shadow 0.15s ease",
                "&:hover": { borderColor: PRIMARY, boxShadow: "0 2px 10px rgba(27,92,32,0.08)" },
              }}
            >
              <Box>
                <Typography variant="subtitle1" fontWeight={700} color={PRIMARY} sx={{ mb: 0.5 }}>
                  {report.name}
                </Typography>
                <Typography variant="body2" color="#646464">
                  {report.description}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1.5 }}>
                <ChevronRightIcon sx={{ color: PRIMARY }} />
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Dialog
        open={!!openReport}
        onClose={() => setOpenReport(null)}
        fullWidth
        maxWidth="md"
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        {openReport && (
          <>
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <Box>
                <Typography variant="h6" fontWeight={700} color={PRIMARY}>
                  {openReport.name}
                </Typography>
                <Typography variant="body2" color="#8A8A8A">
                  {openReport.description}
                </Typography>
              </Box>
              <IconButton onClick={() => setOpenReport(null)} size="small">
                <CloseIcon fontSize="small" />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers>
              <ReportPreview entityKey={openReport.entityKey} />
              <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                <Button
                  startIcon={<DownloadIcon />}
                  onClick={() => toast.info("Exporting report (demo).", { autoClose: 2000 })}
                  sx={{ textTransform: "none", color: PRIMARY }}
                >
                  Export
                </Button>
              </Box>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Reports;
