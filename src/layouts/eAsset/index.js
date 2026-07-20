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
import InventoryIcon from "@mui/icons-material/Inventory";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/VisibilityOutlined";
import EditIcon from "@mui/icons-material/EditOutlined";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import BuildIcon from "@mui/icons-material/Build";
import PaidIcon from "@mui/icons-material/Paid";
import { toast } from "react-toastify";
import PageHeader from "../../Components/PageHeader/PageHeader";
import StatCard from "../../Components/StatCard/StatCard";
import FormModal from "../../Components/FormModal/FormModal";

const PRIMARY = "#1B5C20";

const CATEGORIES = ["Machinery", "Vehicle", "IT Equipment", "Furniture", "Building"];
const LOCATIONS = ["Colombo Factory", "Gampaha Warehouse", "Head Office", "Kurunegala Plant"];
const STATUSES = ["In Use", "Under Maintenance", "Disposed"];

const fmt = (n) =>
  n.toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const EMPTY_ASSET = {
  name: "",
  category: "",
  location: "",
  purchaseDate: "",
  value: "",
  status: "In Use",
};

// ---- Mockup asset register data ----
const INITIAL_ASSETS = [
  { assetCode: "AST0231", name: "Coconut Oil Extraction Machine", category: "Machinery", location: "Colombo Factory", purchaseDate: "2019-03-12", value: 4250000, status: "In Use" },
  { assetCode: "AST0198", name: "Lorry - Isuzu Elf", category: "Vehicle", location: "Gampaha Warehouse", purchaseDate: "2021-07-05", value: 6800000, status: "In Use" },
  { assetCode: "AST0345", name: "Dell OptiPlex Desktop", category: "IT Equipment", location: "Head Office", purchaseDate: "2022-01-19", value: 145000, status: "In Use" },
  { assetCode: "AST0087", name: "Desiccating Dryer Unit", category: "Machinery", location: "Kurunegala Plant", purchaseDate: "2017-11-05", value: 2100000, status: "Under Maintenance" },
  { assetCode: "AST0412", name: "Office Workstation Set", category: "Furniture", location: "Head Office", purchaseDate: "2023-06-01", value: 320000, status: "In Use" },
  { assetCode: "AST0156", name: "Packaging Sealer Machine", category: "Machinery", location: "Colombo Factory", purchaseDate: "2020-09-23", value: 980000, status: "In Use" },
  { assetCode: "AST0289", name: "Warehouse Storage Building", category: "Building", location: "Gampaha Warehouse", purchaseDate: "2015-02-11", value: 18500000, status: "In Use" },
  { assetCode: "AST0503", name: "Forklift - Toyota", category: "Vehicle", location: "Kurunegala Plant", purchaseDate: "2018-05-30", value: 3200000, status: "Disposed" },
];

const STATUS_COLOR = {
  "In Use": { bg: "#E6F4E6", text: PRIMARY },
  "Under Maintenance": { bg: "#FFF4E0", text: "#B26A00" },
  Disposed: { bg: "#F5F5F5", text: "#8A8A8A" },
};

const EAsset = () => {
  const [search, setSearch] = useState("");
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formValues, setFormValues] = useState(EMPTY_ASSET);
  const [errors, setErrors] = useState({});

  const filtered = assets.filter((a) =>
    [a.assetCode, a.name, a.category, a.location]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const notify = () =>
    toast.info("This is a demo screen with mockup data.", { autoClose: 2000 });

  const inUseCount = assets.filter((a) => a.status === "In Use").length;
  const maintenanceCount = assets.filter((a) => a.status === "Under Maintenance").length;
  const totalValue = assets.reduce((sum, a) => sum + a.value, 0);

  const openAddDialog = () => {
    setFormValues(EMPTY_ASSET);
    setErrors({});
    setDialogOpen(true);
  };

  const handleFieldChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const nextAssetCode = () => {
    const max = assets.reduce((m, a) => {
      const n = parseInt(a.assetCode.replace(/\D/g, ""), 10);
      return n > m ? n : m;
    }, 0);
    return `AST${String(max + 1).padStart(4, "0")}`;
  };

  const handleSubmit = () => {
    const newErrors = {};
    if (!formValues.name.trim()) newErrors.name = "Asset name is required";
    if (!formValues.category) newErrors.category = "Select a category";
    if (!formValues.location) newErrors.location = "Select a location";
    if (!formValues.purchaseDate) newErrors.purchaseDate = "Purchase date is required";
    if (!formValues.value || isNaN(Number(formValues.value)))
      newErrors.value = "Enter a valid value";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newAsset = {
      assetCode: nextAssetCode(),
      name: formValues.name,
      category: formValues.category,
      location: formValues.location,
      purchaseDate: formValues.purchaseDate,
      value: Number(formValues.value),
      status: formValues.status,
    };
    setAssets((prev) => [newAsset, ...prev]);
    setDialogOpen(false);
    toast.success(`Asset "${newAsset.name}" added.`, { autoClose: 2000 });
  };

  return (
    <Box>
      <PageHeader
        icon={<InventoryIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="eAsset"
        subtitle="Manage the company asset register, categories and maintenance status."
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
            Add Asset
          </Button>
        }
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<Inventory2Icon />} label="Total Assets" value={assets.length} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<InventoryIcon />} label="In Use" value={inUseCount} color="#2E7D32" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<BuildIcon />} label="Under Maintenance" value={maintenanceCount} color="#B26A00" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<PaidIcon />} label="Total Value" value={`Rs. ${fmt(totalValue)}`} color="#1565C0" />
        </Grid>
      </Grid>

      <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}>
        <Box sx={{ p: 2 }}>
          <TextField
            size="small"
            placeholder="Search by asset code, name, category or location..."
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
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Asset</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Asset Code</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Location</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Purchase Date</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="right">
                  Value (Rs.)
                </TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700, color: PRIMARY }} align="center">
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((a) => (
                <TableRow key={a.assetCode} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {a.name}
                    </Typography>
                  </TableCell>
                  <TableCell>{a.assetCode}</TableCell>
                  <TableCell>{a.category}</TableCell>
                  <TableCell>{a.location}</TableCell>
                  <TableCell>{a.purchaseDate}</TableCell>
                  <TableCell align="right">{fmt(a.value)}</TableCell>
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
                    <IconButton size="small" onClick={notify}>
                      <EditIcon fontSize="small" sx={{ color: "#646464" }} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                      No assets found.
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
        title="Add Asset"
        subtitle={`New asset will be assigned code ${nextAssetCode()}.`}
        submitLabel="Add Asset"
        values={formValues}
        errors={errors}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
        fields={[
          { name: "name", label: "Asset Name", required: true },
          {
            name: "category",
            label: "Category",
            type: "select",
            options: CATEGORIES,
            required: true,
            half: true,
          },
          {
            name: "location",
            label: "Location",
            type: "select",
            options: LOCATIONS,
            required: true,
            half: true,
          },
          { name: "purchaseDate", label: "Purchase Date", type: "date", required: true, half: true },
          { name: "value", label: "Value (Rs.)", type: "number", required: true, half: true },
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

export default EAsset;
