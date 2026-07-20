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
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import DownloadIcon from "@mui/icons-material/DownloadOutlined";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CheckCircleIcon from "@mui/icons-material/CheckCircleOutline";
import PendingIcon from "@mui/icons-material/PendingActionsOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { toast } from "react-toastify";
import PageHeader from "../../Components/PageHeader/PageHeader";
import StatCard from "../../Components/StatCard/StatCard";
import FormModal from "../../Components/FormModal/FormModal";

const PRIMARY = "#1B5C20";

const STATUSES = ["Paid", "Pending", "Overdue"];

const fmt = (n) =>
  n.toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const EMPTY_INVOICE = {
  customer: "",
  invoiceDate: "",
  dueDate: "",
  amount: "",
  status: "Pending",
};

// ---- Mockup invoice data ----
const INITIAL_INVOICES = [
  { invoiceNo: "INV3231", customer: "Cargills Food City - Nugegoda", invoiceDate: "2026-06-05", dueDate: "2026-07-05", amount: 168000, status: "Paid" },
  { invoiceNo: "INV3232", customer: "Keells Super - Kandy", invoiceDate: "2026-06-10", dueDate: "2026-07-10", amount: 90000, status: "Paid" },
  { invoiceNo: "INV3233", customer: "Arpico Supercentre - Colombo", invoiceDate: "2026-06-15", dueDate: "2026-07-15", amount: 64000, status: "Pending" },
  { invoiceNo: "INV3234", customer: "Lanka Sathosa - Gampaha", invoiceDate: "2026-05-20", dueDate: "2026-06-20", amount: 128000, status: "Overdue" },
  { invoiceNo: "INV3235", customer: "Glomark - Rajagiriya", invoiceDate: "2026-06-22", dueDate: "2026-07-22", amount: 82500, status: "Pending" },
  { invoiceNo: "INV3236", customer: "Cargills Food City - Kurunegala", invoiceDate: "2026-06-01", dueDate: "2026-07-01", amount: 112000, status: "Paid" },
  { invoiceNo: "INV3237", customer: "Keells Super - Negombo", invoiceDate: "2026-05-12", dueDate: "2026-06-12", amount: 75000, status: "Overdue" },
];

const STATUS_COLOR = {
  Paid: { bg: "#E6F4E6", text: PRIMARY },
  Pending: { bg: "#FFF4E0", text: "#B26A00" },
  Overdue: { bg: "#FBE7E6", text: "#C0392B" },
};

const EFinancials = () => {
  const [search, setSearch] = useState("");
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formValues, setFormValues] = useState(EMPTY_INVOICE);
  const [errors, setErrors] = useState({});

  const filtered = invoices.filter((i) =>
    [i.invoiceNo, i.customer].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const notify = () =>
    toast.info("This is a demo screen with mockup data.", { autoClose: 2000 });

  const totalInvoiced = invoices.reduce((sum, i) => sum + i.amount, 0);
  const paidAmount = invoices.filter((i) => i.status === "Paid").reduce((sum, i) => sum + i.amount, 0);
  const overdueCount = invoices.filter((i) => i.status === "Overdue").length;

  const openAddDialog = () => {
    setFormValues(EMPTY_INVOICE);
    setErrors({});
    setDialogOpen(true);
  };

  const handleFieldChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const nextInvoiceNo = () => {
    const max = invoices.reduce((m, i) => {
      const n = parseInt(i.invoiceNo.replace(/\D/g, ""), 10);
      return n > m ? n : m;
    }, 0);
    return `INV${max + 1}`;
  };

  const handleSubmit = () => {
    const newErrors = {};
    if (!formValues.customer.trim()) newErrors.customer = "Customer is required";
    if (!formValues.invoiceDate) newErrors.invoiceDate = "Invoice date is required";
    if (!formValues.dueDate) newErrors.dueDate = "Due date is required";
    if (
      formValues.invoiceDate &&
      formValues.dueDate &&
      new Date(formValues.dueDate) < new Date(formValues.invoiceDate)
    ) {
      newErrors.dueDate = "Due date cannot be before invoice date";
    }
    if (!formValues.amount || isNaN(Number(formValues.amount)))
      newErrors.amount = "Enter a valid amount";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newInvoice = {
      invoiceNo: nextInvoiceNo(),
      customer: formValues.customer,
      invoiceDate: formValues.invoiceDate,
      dueDate: formValues.dueDate,
      amount: Number(formValues.amount),
      status: formValues.status,
    };
    setInvoices((prev) => [newInvoice, ...prev]);
    setDialogOpen(false);
    toast.success(`Invoice ${newInvoice.invoiceNo} added.`, { autoClose: 2000 });
  };

  return (
    <Box>
      <PageHeader
        icon={<AccountBalanceIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="eFinancials"
        subtitle="Manage customer invoices, payment status and receivables."
        action={
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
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
              Export
            </Button>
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
              New Invoice
            </Button>
          </Box>
        }
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<ReceiptIcon />} label="Total Invoiced" value={`Rs. ${fmt(totalInvoiced)}`} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<CheckCircleIcon />} label="Paid" value={`Rs. ${fmt(paidAmount)}`} color="#2E7D32" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<PendingIcon />} label="Total Invoices" value={invoices.length} color="#1565C0" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<ErrorOutlineIcon />} label="Overdue" value={overdueCount} color="#C0392B" />
        </Grid>
      </Grid>

      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}>
        <Box sx={{ p: 2 }}>
          <TextField
            size="small"
            placeholder="Search by invoice no or customer..."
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
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Invoice No</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Invoice Date</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Due Date</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="right">
                  Amount (Rs.)
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((i) => (
                <TableRow key={i.invoiceNo} hover>
                  <TableCell>{i.invoiceNo}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {i.customer}
                    </Typography>
                  </TableCell>
                  <TableCell>{i.invoiceDate}</TableCell>
                  <TableCell>{i.dueDate}</TableCell>
                  <TableCell align="right">{fmt(i.amount)}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={i.status}
                      sx={{
                        backgroundColor: STATUS_COLOR[i.status].bg,
                        color: STATUS_COLOR[i.status].text,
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
                      No invoices found.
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
        title="New Invoice"
        subtitle={`New invoice will be assigned number ${nextInvoiceNo()}.`}
        submitLabel="Add Invoice"
        values={formValues}
        errors={errors}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        fields={[
          { name: "customer", label: "Customer", required: true },
          { name: "invoiceDate", label: "Invoice Date", type: "date", required: true, half: true },
          { name: "dueDate", label: "Due Date", type: "date", required: true, half: true },
          { name: "amount", label: "Amount (Rs.)", type: "number", required: true, half: true },
          {
            name: "status",
            label: "Status",
            type: "select",
            options: STATUSES,
            required: true,
            half: true,
          },
        ]}
      />
    </Box>
  );
};

export default EFinancials;
