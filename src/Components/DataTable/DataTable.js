import { useMemo, useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Pagination,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";

const PRIMARY = "#1B5C20";

/**
 * Generic, config-driven data table used across the Payroll module.
 * Mirrors the look of the existing Master File Maintenance tables:
 * search box, green-tinted header row, status chips, "Showing x to y
 * of z entries" footer with pagination.
 *
 * columns: [{ key, label, align, render(row) }]
 * rows: array of row objects (each should have a stable `id`)
 * searchKeys: which row keys the search box matches against
 * toolbarExtra: optional node rendered next to the search box (filters etc.)
 * onAdd: optional { label, onClick } to show a "+ New" button
 * loading: shows a spinner instead of rows
 */
const DataTable = ({
  columns,
  rows,
  searchKeys = [],
  searchPlaceholder = "Search...",
  toolbarExtra = null,
  onAdd,
  loading = false,
  emptyMessage = "No records found.",
  pageSize = 8,
  dense = true,
}) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter((row) =>
      searchKeys.some((key) =>
        String(row[key] ?? "")
          .toLowerCase()
          .includes(q)
      )
    );
  }, [rows, search, searchKeys]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const startIdx = filtered.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endIdx = Math.min(currentPage * pageSize, filtered.length);

  return (
    <Paper
      elevation={0}
      sx={{ borderRadius: 3, border: "1px solid #EAEAEA", overflow: "hidden" }}
    >
      <Box
        sx={{
          p: 2,
          display: "flex",
          flexWrap: "wrap",
          gap: 1.5,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, flex: 1 }}>
          <TextField
            size="small"
            placeholder={searchPlaceholder}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: "#646464" }} />
                </InputAdornment>
              ),
              sx: { borderRadius: 2 },
            }}
            sx={{ minWidth: 240, flex: 1, maxWidth: 360 }}
          />
          {toolbarExtra}
        </Box>
        {onAdd && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={onAdd.onClick}
            sx={{
              backgroundColor: PRIMARY,
              textTransform: "none",
              borderRadius: 2,
              "&:hover": { backgroundColor: "#145016" },
            }}
          >
            {onAdd.label}
          </Button>
        )}
      </Box>

      <TableContainer>
        <Table size={dense ? "small" : "medium"}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F2F7F2" }}>
              {columns.map((col) => (
                <TableCell
                  key={col.key}
                  align={col.align || "left"}
                  sx={{ fontWeight: 700, color: PRIMARY, whiteSpace: "nowrap" }}
                >
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  <Box sx={{ py: 4 }}>
                    <CircularProgress size={26} sx={{ color: PRIMARY }} />
                  </Box>
                </TableCell>
              </TableRow>
            ) : pageRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center">
                  <Typography variant="body2" color="#646464" sx={{ py: 3 }}>
                    {emptyMessage}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((row) => (
                <TableRow key={row.id} hover>
                  {columns.map((col) => (
                    <TableCell key={col.key} align={col.align || "left"}>
                      {col.render ? col.render(row) : row[col.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {!loading && filtered.length > 0 && (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1.5,
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
          }}
        >
          <Typography variant="caption" color="#8A8A8A">
            Showing {startIdx} to {endIdx} of {filtered.length} entries
          </Typography>
          <Pagination
            size="small"
            count={pageCount}
            page={currentPage}
            onChange={(_, value) => setPage(value)}
            shape="rounded"
            sx={{
              "& .Mui-selected": {
                backgroundColor: `${PRIMARY} !important`,
                color: "#fff",
              },
            }}
          />
        </Box>
      )}
    </Paper>
  );
};

export default DataTable;
