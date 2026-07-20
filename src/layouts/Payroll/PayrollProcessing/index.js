import { useState } from "react";
import {
  Box,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  MenuItem,
  TextField,
  Grid,
  CircularProgress,
} from "@mui/material";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { toast } from "react-toastify";
import PageHeader from "../../../Components/PageHeader/PageHeader";
import DataTable from "../../../Components/DataTable/DataTable";
import usePayrollEntity from "../../../utils/usePayrollEntity";
import { fmtRs } from "../../../utils/payrollFormat";

const PRIMARY = "#1B5C20";

const STEPS = [
  { label: "Generate Payroll", description: "Select the payroll period and employee batch to run." },
  { label: "Payroll Calculation", description: "Calculate earnings, deductions, EPF/ETF and PAYE for every employee in the batch." },
  { label: "Payroll Validation", description: "Validate the run against configured rules and flag exceptions." },
  { label: "Payroll Recalculation", description: "Recalculate after resolving any exceptions found during validation." },
  { label: "Payroll Preview", description: "Preview the final payroll run before sending it for approval." },
];

const PayrollProcessing = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [running, setRunning] = useState(false);
  const { list: preview, loading } = usePayrollEntity("payrollPreview");

  const runStep = () => {
    setRunning(true);
    setTimeout(() => {
      setRunning(false);
      toast.success(`${STEPS[activeStep].label} completed.`, { autoClose: 1800 });
      setActiveStep((s) => Math.min(s + 1, STEPS.length - 1));
    }, 700);
  };

  const isPreviewStep = activeStep === STEPS.length - 1;
  const totalGross = preview.reduce((s, r) => s + r.gross, 0);
  const totalNet = preview.reduce((s, r) => s + r.net, 0);

  return (
    <Box>
      <PageHeader
        icon={<PlayCircleOutlineIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Payroll Processing"
        subtitle="Generate, calculate, validate and preview a payroll run before approval."
      />

      <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #EAEAEA", mb: 3 }}>
        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{
            mb: 3,
            "& .MuiStepIcon-root.Mui-active": { color: PRIMARY },
            "& .MuiStepIcon-root.Mui-completed": { color: PRIMARY },
          }}
        >
          {STEPS.map((step) => (
            <Step key={step.label}>
              <StepLabel>{step.label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {!isPreviewStep && (
          <>
            <Typography variant="body2" color="#646464" sx={{ mb: 2 }}>
              {STEPS[activeStep].description}
            </Typography>

            {activeStep === 0 && (
              <Grid container spacing={2} sx={{ mb: 2, maxWidth: 480 }}>
                <Grid item xs={12} sm={6}>
                  <TextField select size="small" label="Payroll Period" defaultValue="2026-07" fullWidth>
                    <MenuItem value="2026-07">July 2026</MenuItem>
                    <MenuItem value="2026-06">June 2026</MenuItem>
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField select size="small" label="Batch" defaultValue="monthly" fullWidth>
                    <MenuItem value="monthly">July 2026 Monthly Batch</MenuItem>
                    <MenuItem value="daily">July 2026 Daily Wages Batch</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
            )}

            <Button
              variant="contained"
              onClick={runStep}
              disabled={running}
              startIcon={running ? <CircularProgress size={16} sx={{ color: "#fff" }} /> : null}
              sx={{
                backgroundColor: PRIMARY,
                textTransform: "none",
                borderRadius: 2,
                px: 3,
                "&:hover": { backgroundColor: "#145016" },
              }}
            >
              {running ? "Processing..." : `Run: ${STEPS[activeStep].label}`}
            </Button>
          </>
        )}

        {isPreviewStep && (
          <>
            <Typography variant="body2" color="#646464" sx={{ mb: 2 }}>
              {STEPS[activeStep].description} Gross: <b>{fmtRs(totalGross)}</b> &nbsp;|&nbsp; Net:{" "}
              <b style={{ color: PRIMARY }}>{fmtRs(totalNet)}</b>
            </Typography>
            <DataTable
              loading={loading}
              rows={preview}
              searchKeys={["empNo", "name"]}
              searchPlaceholder="Search employees..."
              pageSize={6}
              columns={[
                { key: "name", label: "Employee", render: (r) => `${r.name} (${r.empNo})` },
                { key: "basic", label: "Basic", align: "right", render: (r) => fmtRs(r.basic) },
                { key: "gross", label: "Gross", align: "right", render: (r) => fmtRs(r.gross) },
                { key: "epf", label: "EPF", align: "right", render: (r) => fmtRs(r.epf) },
                { key: "paye", label: "PAYE", align: "right", render: (r) => fmtRs(r.paye) },
                { key: "net", label: "Net Pay", align: "right", render: (r) => fmtRs(r.net) },
              ]}
            />
            <Box sx={{ mt: 2, display: "flex", gap: 1.5 }}>
              <Button
                variant="outlined"
                onClick={() => setActiveStep(0)}
                sx={{ textTransform: "none", borderColor: PRIMARY, color: PRIMARY, borderRadius: 2 }}
              >
                Start New Run
              </Button>
              <Button
                variant="contained"
                onClick={() => toast.info("Payroll run submitted for approval.", { autoClose: 2000 })}
                sx={{ backgroundColor: PRIMARY, textTransform: "none", borderRadius: 2, "&:hover": { backgroundColor: "#145016" } }}
              >
                Submit for Approval
              </Button>
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
};

export default PayrollProcessing;
