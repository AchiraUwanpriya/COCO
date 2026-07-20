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
import StorefrontIcon from "@mui/icons-material/Storefront";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PendingIcon from "@mui/icons-material/PendingActionsOutlined";
import PaidIcon from "@mui/icons-material/Paid";
import { toast } from "react-toastify";
import PageHeader from "../../Components/PageHeader/PageHeader";
import StatCard from "../../Components/StatCard/StatCard";
import FormModal from "../../Components/FormModal/FormModal";

const PRIMARY = "#1B5C20";

const PRODUCTS = [
  "Coconut Oil 1L",
  "Coconut Oil 5L",
  "Virgin Coconut Oil 250ml",
  "Desiccated Coconut 500g",
  "Coconut Milk Powder 400g",
];
const STATUSES = ["Pending", "Confirmed", "Delivered", "Cancelled"];

const fmt = (n) =>
  n.toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const EMPTY_ORDER = {
  customer: "",
  product: "",
  qty: "",
  orderDate: "",
  amount: "",
  status: "Pending",
};

// ---- Mockup sales order data ----
const INITIAL_ORDERS = [
  { orderNo: "SO2231", customer: "Cargills Food City - Nugegoda", product: "Coconut Oil 5L", qty: 120, orderDate: "2026-06-25", amount: 168000, status: "Delivered" },
  { orderNo: "SO2232", customer: "Keells Super - Kandy", product: "Virgin Coconut Oil 250ml", qty: 300, orderDate: "2026-06-27", amount: 90000, status: "Delivered" },
  { orderNo: "SO2233", customer: "Arpico Supercentre - Colombo", product: "Desiccated Coconut 500g", qty: 200, orderDate: "2026-06-29", amount: 64000, status: "Confirmed" },
  { orderNo: "SO2234", customer: "Lanka Sathosa - Gampaha", product: "Coconut Oil 1L", qty: 400, orderDate: "2026-06-30", amount: 128000, status: "Pending" },
  { orderNo: "SO2235", customer: "Glomark - Rajagiriya", product: "Coconut Milk Powder 400g", qty: 150, orderDate: "2026-07-01", amount: 82500, status: "Confirmed" },
  { orderNo: "SO2236", customer: "Cargills Food City - Kurunegala", product: "Coconut Oil 5L", qty: 80, orderDate: "2026-07-01", amount: 112000, status: "Pending" },
  { orderNo: "SO2237", customer: "Keells Super - Negombo", product: "Virgin Coconut Oil 250ml", qty: 250, orderDate: "2026-06-20", amount: 75000, status: "Cancelled" },
];

const STATUS_COLOR = {
  Delivered: { bg: "#E6F4E6", text: PRIMARY },
  Confirmed: { bg: "#EAF1FB", text: "#1565C0" },
  Pending: { bg: "#FFF4E0", text: "#B26A00" },
  Cancelled: { bg: "#FBE7E6", text: "#C0392B" },
};

const ECommercial = () => {
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formValues, setFormValues] = useState(EMPTY_ORDER);
  const [errors, setErrors] = useState({});

  const filtered = orders.filter((o) =>
    [o.orderNo, o.customer, o.product].join(" ").toLowerCase().includes(search.toLowerCase())
  );

  const notify = () =>
    toast.info("This is a demo screen with mockup data.", { autoClose: 2000 });

  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;
  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.amount, 0);

  const openAddDialog = () => {
    setFormValues(EMPTY_ORDER);
    setErrors({});
    setDialogOpen(true);
  };

  const handleFieldChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const nextOrderNo = () => {
    const max = orders.reduce((m, o) => {
      const n = parseInt(o.orderNo.replace(/\D/g, ""), 10);
      return n > m ? n : m;
    }, 0);
    return `SO${max + 1}`;
  };

  const handleSubmit = () => {
    const newErrors = {};
    if (!formValues.customer.trim()) newErrors.customer = "Customer is required";
    if (!formValues.product) newErrors.product = "Select a product";
    if (!formValues.qty || isNaN(Number(formValues.qty)))
      newErrors.qty = "Enter a valid quantity";
    if (!formValues.orderDate) newErrors.orderDate = "Order date is required";
    if (!formValues.amount || isNaN(Number(formValues.amount)))
      newErrors.amount = "Enter a valid amount";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newOrder = {
      orderNo: nextOrderNo(),
      customer: formValues.customer,
      product: formValues.product,
      qty: Number(formValues.qty),
      orderDate: formValues.orderDate,
      amount: Number(formValues.amount),
      status: formValues.status,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setDialogOpen(false);
    toast.success(`Order ${newOrder.orderNo} added.`, { autoClose: 2000 });
  };

  return (
    <Box>
      <PageHeader
        icon={<StorefrontIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="eCommercial"
        subtitle="Track sales orders, customers and delivery status."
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
            New Order
          </Button>
        }
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<ReceiptLongIcon />} label="Total Orders" value={orders.length} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<LocalShippingIcon />} label="Delivered" value={deliveredCount} color="#2E7D32" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<PendingIcon />} label="Pending" value={pendingCount} color="#B26A00" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<PaidIcon />} label="Total Revenue" value={`Rs. ${fmt(totalRevenue)}`} color="#1565C0" />
        </Grid>
      </Grid>

      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}>
        <Box sx={{ p: 2 }}>
          <TextField
            size="small"
            placeholder="Search by order no, customer or product..."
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
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Order No</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Customer</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Product</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="right">
                  Qty
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Order Date</TableCell>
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
              {filtered.map((o) => (
                <TableRow key={o.orderNo} hover>
                  <TableCell>{o.orderNo}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {o.customer}
                    </Typography>
                  </TableCell>
                  <TableCell>{o.product}</TableCell>
                  <TableCell align="right">{o.qty}</TableCell>
                  <TableCell>{o.orderDate}</TableCell>
                  <TableCell align="right">{fmt(o.amount)}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={o.status}
                      sx={{
                        backgroundColor: STATUS_COLOR[o.status].bg,
                        color: STATUS_COLOR[o.status].text,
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
                  <TableCell colSpan={8} align="center">
                    <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                      No orders found.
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
        title="New Sales Order"
        subtitle={`New order will be assigned number ${nextOrderNo()}.`}
        submitLabel="Add Order"
        values={formValues}
        errors={errors}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        fields={[
          { name: "customer", label: "Customer", required: true },
          {
            name: "product",
            label: "Product",
            type: "select",
            options: PRODUCTS,
            required: true,
            half: true,
          },
          { name: "qty", label: "Quantity", type: "number", required: true, half: true },
          { name: "orderDate", label: "Order Date", type: "date", required: true, half: true },
          { name: "amount", label: "Amount (Rs.)", type: "number", required: true, half: true },
          {
            name: "status",
            label: "Status",
            type: "select",
            options: STATUSES,
            required: true,
          },
        ]}
      />
    </Box>
  );
};

export default ECommercial;
