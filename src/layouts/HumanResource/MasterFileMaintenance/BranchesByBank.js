import { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Avatar,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import PlaceIcon from "@mui/icons-material/Place";

import { pick, getRowCode, getRowName, getRowIsActive, getRowRemarks } from "../../../utils/masterDataUtils";

const PRIMARY = "#1B5C20";

const BANK_ID_KEYS = ["HBD_BANK_ID", "BankId", "bankId"];
const BANK_CODE_KEYS = ["HBD_BANK_CODE", "BankCode", "bankCode"];
const BANK_NAME_KEYS = ["HBD_BANK_NAME", "BankName", "bankName"];
const BANK_SHORTNAME_KEYS = ["HBD_SHORT_NAME", "ShortName", "shortName"];
const BANK_SWIFT_KEYS = ["HBD_SWIFT_CODE", "SwiftCode", "swiftCode"];
const BANK_HEADOFFICE_KEYS = ["HBD_HEAD_OFFICE", "HeadOffice", "headOffice"];
const BANK_REMARKS_KEYS = ["HBD_REMARKS", "BankRemarks", "bankRemarks", "Remarks", "remarks"];

const BRANCH_ID_KEYS = ["BranchId", "branchId", "p_branchId"];
const BRANCH_CODE_KEYS = ["BranchCode", "branchCode", "p_branchCode"];
const BRANCH_NAME_KEYS = ["BranchName", "branchName", "p_branchName"];
const BRANCH_ADDRESS_KEYS = ["HBB_ADDRESS", "BranchAddress", "branchAddress", "p_branchAddress", "Address"];
const BRANCH_REMARKS_KEYS = ["BranchRemarks", "branchRemarks", "Remarks", "remarks"];
// The bank id the branch record points back to - this is the raw/encoded id
// coming from GetAllBranch that we decode against the Banks list.
const BRANCH_BANKID_KEYS = ["BankId", "bankId", "p_bankId", "HBD_BANK_ID"];

const decodeBank = (bankRow) => ({
  id: String(pick(bankRow, BANK_ID_KEYS, "")),
  code: getRowCode(bankRow, BANK_CODE_KEYS),
  name: getRowName(bankRow, BANK_NAME_KEYS) || "Unnamed Bank",
  shortName: pick(bankRow, BANK_SHORTNAME_KEYS),
  swiftCode: pick(bankRow, BANK_SWIFT_KEYS),
  headOffice: pick(bankRow, BANK_HEADOFFICE_KEYS),
  remarks: pick(bankRow, BANK_REMARKS_KEYS),
  isActive: getRowIsActive(bankRow),
});

const decodeBranch = (branchRow) => ({
  raw: branchRow,
  id: pick(branchRow, BRANCH_ID_KEYS, ""),
  bankId: String(pick(branchRow, BRANCH_BANKID_KEYS, "")),
  code: getRowCode(branchRow, BRANCH_CODE_KEYS),
  name: getRowName(branchRow, BRANCH_NAME_KEYS) || "Unnamed Branch",
  address: pick(branchRow, BRANCH_ADDRESS_KEYS),
  isActive: getRowIsActive(branchRow),
  remarks: getRowRemarks(branchRow, BRANCH_REMARKS_KEYS),
});

const StatusChip = ({ active }) => (
  <Chip
    size="small"
    label={active ? "Active" : "Inactive"}
    sx={{
      backgroundColor: active ? "#E6F4E6" : "#F5F5F5",
      color: active ? PRIMARY : "#8A8A8A",
      fontWeight: 600,
    }}
  />
);

/**
 * Bank Branches tab, redesigned:
 * - The raw branch record only carries a BankId. We decode that BankId
 *   against the Banks master list (loaded separately via GetBanks) so every
 *   branch is shown together with its bank's full details (name, code,
 *   SWIFT, head office), not just a bare id.
 * - Branches are grouped into one section per bank, so it's immediately
 *   clear which branches belong to which bank instead of one flat list.
 */
const BranchesByBank = ({ branches, banks, loading, search }) => {
  const [expanded, setExpanded] = useState(null);

  const bankById = useMemo(() => {
    const map = {};
    (banks || []).forEach((b) => {
      const decoded = decodeBank(b);
      if (decoded.id) map[decoded.id] = decoded;
    });
    return map;
  }, [banks]);

  const groups = useMemo(() => {
    const decodedBranches = (branches || []).map(decodeBranch);

    const q = (search || "").trim().toLowerCase();
    const filtered = q
      ? decodedBranches.filter((br) => {
          const bank = bankById[br.bankId];
          const haystack = [
            br.name,
            br.code,
            br.address,
            bank && bank.name,
            bank && bank.code,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();
          return haystack.includes(q);
        })
      : decodedBranches;

    const byBank = new Map();
    filtered.forEach((br) => {
      const key = br.bankId || "unknown";
      if (!byBank.has(key)) byBank.set(key, []);
      byBank.get(key).push(br);
    });

    const result = Array.from(byBank.entries()).map(([bankId, brs]) => ({
      bank: bankById[bankId] || null,
      bankId,
      branches: brs.sort((a, b) => a.name.localeCompare(b.name)),
    }));

    result.sort((a, b) => {
      if (!a.bank) return 1;
      if (!b.bank) return -1;
      return a.bank.name.localeCompare(b.bank.name);
    });

    return result;
  }, [branches, bankById, search]);

  if (loading) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="body2" color="#646464">
          Loading branches...
        </Typography>
      </Box>
    );
  }

  if (groups.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="body2" color="#646464">
          No branches found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      {groups.map((group, idx) => {
        const key = group.bankId || `group-${idx}`;
        const bank = group.bank;
        return (
          <Accordion
            key={key}
            expanded={expanded === key || (expanded === null && idx === 0)}
            onChange={(e, isExp) => setExpanded(isExp ? key : "")}
            elevation={0}
            disableGutters
            sx={{
              border: "1px solid #EAEAEA",
              borderRadius: "12px !important",
              mb: 1.5,
              overflow: "hidden",
              "&:before": { display: "none" },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: PRIMARY }} />}
              sx={{
                backgroundColor: "#F2F7F2",
                "& .MuiAccordionSummary-content": { alignItems: "center", my: 1 },
              }}
            >
              <Avatar sx={{ bgcolor: PRIMARY, width: 40, height: 40, mr: 1.5 }}>
                <AccountBalanceIcon fontSize="small" />
              </Avatar>
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                  <Typography variant="subtitle1" fontWeight={700} color={PRIMARY} noWrap>
                    {bank ? bank.name : "Unmatched / Unknown Bank"}
                  </Typography>
                  {bank && bank.code && (
                    <Chip size="small" label={bank.code} sx={{ fontWeight: 600 }} />
                  )}
                  {bank && bank.swiftCode && (
                    <Chip size="small" label={`SWIFT: ${bank.swiftCode}`} variant="outlined" />
                  )}
                  {bank && <StatusChip active={bank.isActive} />}
                </Box>
                <Typography variant="caption" color="#8A8A8A" noWrap sx={{ display: "block" }}>
                  {bank && bank.headOffice ? `Head Office: ${bank.headOffice} · ` : ""}
                  {!bank ? `Bank ID: ${group.bankId || "-"} (not found in Banks list) · ` : ""}
                  {group.branches.length} branch{group.branches.length === 1 ? "" : "es"}
                </Typography>
              </Box>
              <Chip
                icon={<AccountTreeIcon sx={{ fontSize: 16 }} />}
                label={group.branches.length}
                size="small"
                sx={{ backgroundColor: PRIMARY, color: "#fff", fontWeight: 700, ml: 1 }}
              />
            </AccordionSummary>

            <AccordionDetails sx={{ p: 0 }}>
              {bank && bank.remarks && (
                <Box sx={{ px: 2, pt: 1.5 }}>
                  <Typography variant="caption" color="#8A8A8A">
                    Bank remarks: {bank.remarks}
                  </Typography>
                </Box>
              )}
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: "#646464" }}>Branch Code</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#646464" }}>Branch Name</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#646464" }}>Address</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#646464" }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "#646464" }}>Remarks</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {group.branches.map((br) => (
                      <TableRow key={br.id || br.code} hover>
                        <TableCell>{br.code || "-"}</TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>{br.name}</TableCell>
                        <TableCell>
                          {br.address ? (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                              <PlaceIcon sx={{ fontSize: 15, color: "#8A8A8A" }} />
                              <Typography variant="body2">{br.address}</Typography>
                            </Box>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                        <TableCell>
                          <StatusChip active={br.isActive} />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="#8A8A8A">
                            {br.remarks || "-"}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
};

export default BranchesByBank;
