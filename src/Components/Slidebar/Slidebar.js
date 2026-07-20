import { useState, useEffect } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Avatar,
  IconButton,
  Tooltip,
  Collapse,
  useMediaQuery,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import StorefrontIcon from "@mui/icons-material/Storefront";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import PeopleIcon from "@mui/icons-material/People";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import CloseIcon from "@mui/icons-material/Close";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FolderCopyIcon from "@mui/icons-material/FolderCopy";
import BadgeIcon from "@mui/icons-material/Badge";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import PaymentsIcon from "@mui/icons-material/Payments";
import DashboardCustomizeIcon from "@mui/icons-material/DashboardCustomize";
import FolderCopyOutlinedIcon from "@mui/icons-material/FolderCopyOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../../context/AuthContext";
import Textlogo from "../../assets/images/Textlogo.png";

const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 68;

const PRIMARY = "#1B5C20";
const PRIMARY_DARK = "#145016";

const ALL_NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />,
    key: "DASHBOARD",
  },
  {
    label: "eHuman Resource",
    icon: <PeopleIcon />,
    key: "HUMANRESOURCE",
    children: [
      {
        label: "Employee Details",
        path: "/hr/employees",
        icon: <BadgeIcon fontSize="small" />,
        key: "HR_EMPLOYEES",
      },
      {
        label: "Master File Maintenance",
        path: "/hr/master-file",
        icon: <FolderCopyIcon fontSize="small" />,
        key: "HR_MASTERFILE",
      },
      {
        label: "Leave Details",
        path: "/hr/leave",
        icon: <EventBusyIcon fontSize="small" />,
        key: "HR_LEAVE",
      },
      {
        label: "Attendance Details",
        path: "/hr/attendance",
        icon: <FactCheckIcon fontSize="small" />,
        key: "HR_ATTENDANCE",
      },
      // {
      //   label: "Payroll Details",
      //   path: "/hr/payroll",
      //   icon: <PaymentsIcon fontSize="small" />,
      //   key: "HR_PAYROLL",
      // },
    ],
  },
  {
    label: "Payroll",
    icon: <PaymentsIcon />,
    key: "PAYROLL",
    children: [
      {
        label: "Dashboard",
        path: "/payroll/dashboard",
        icon: <DashboardCustomizeIcon fontSize="small" />,
        key: "PAYROLL_DASHBOARD",
      },
      {
        label: "Master File Maintenance",
        path: "/payroll/master-file",
        icon: <FolderCopyOutlinedIcon fontSize="small" />,
        key: "PAYROLL_MASTERFILE",
      },
      {
        label: "Employee Salary",
        path: "/payroll/employee-salary",
        icon: <BadgeOutlinedIcon fontSize="small" />,
        key: "PAYROLL_EMPLOYEE_SALARY",
      },
      {
        label: "Payroll Batches",
        path: "/payroll/batches",
        icon: <LayersOutlinedIcon fontSize="small" />,
        key: "PAYROLL_BATCHES",
      },
      {
        label: "Overtime",
        path: "/payroll/overtime",
        icon: <AccessTimeIcon fontSize="small" />,
        key: "PAYROLL_OVERTIME",
      },
      {
        label: "Loans & Advances",
        path: "/payroll/loans-advances",
        icon: <RequestQuoteOutlinedIcon fontSize="small" />,
        key: "PAYROLL_LOANS_ADVANCES",
      },
      {
        label: "Payroll Processing",
        path: "/payroll/processing",
        icon: <PlayCircleOutlineIcon fontSize="small" />,
        key: "PAYROLL_PROCESSING",
      },
      {
        label: "Payroll Approval",
        path: "/payroll/approval",
        icon: <FactCheckOutlinedIcon fontSize="small" />,
        key: "PAYROLL_APPROVAL",
      },
      {
        label: "Payments",
        path: "/payroll/payments",
        icon: <AccountBalanceOutlinedIcon fontSize="small" />,
        key: "PAYROLL_PAYMENTS",
      },
      {
        label: "Payslips",
        path: "/payroll/payslips",
        icon: <ReceiptOutlinedIcon fontSize="small" />,
        key: "PAYROLL_PAYSLIPS",
      },
      {
        label: "Finance Integration",
        path: "/payroll/finance-integration",
        icon: <AccountTreeOutlinedIcon fontSize="small" />,
        key: "PAYROLL_FINANCE_INTEGRATION",
      },
      {
        label: "Reports",
        path: "/payroll/reports",
        icon: <AssessmentOutlinedIcon fontSize="small" />,
        key: "PAYROLL_REPORTS",
      },
      {
        label: "Utilities",
        path: "/payroll/utilities",
        icon: <BuildOutlinedIcon fontSize="small" />,
        key: "PAYROLL_UTILITIES",
      },
    ],
  },
  {
    label: "eAsset",
    path: "/eAsset",
    icon: <InventoryIcon />,
    key: "EASSET",
    disabled: true,
  },
  {
    label: "eCommercial",
    path: "/eCommercial",
    icon: <StorefrontIcon />,
    key: "ECOMMERCIAL",
    disabled: true,
  },
  {
    label: "eFinancials",
    path: "/eFinancials",
    icon: <AccountBalanceIcon />,
    key: "EFINANCIALS",
    disabled: true,
  },
];

const Slidebar = ({ mobileOpen = false, onMobileClose = () => {} }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState({ HUMANRESOURCE: true });
  const navigate = useNavigate();
  const location = useLocation();
  const { handleLogout } = useAuth();
  const isMobile = useMediaQuery("(max-width:900px)");

  const { data: userData } = useSelector((state) => state.userbyServiceNo);
  const { data: authData } = useSelector((state) => state.auth);

  const loggedInUser =
    userData && userData.length > 0 ? userData[0] : authData || null;

  // Show all nav items. (Access-based filtering against the
  // Access/GetAccessHeadComponent API was removed because its response
  // shape didn't match the assumed field names, which caused the entire
  // menu to disappear for real users.)
  const visibleNavItems = ALL_NAV_ITEMS;

  // Auto-expand the group that contains the active route
  useEffect(() => {
    visibleNavItems.forEach((item) => {
      if (
        item.children &&
        item.children.some((child) => location.pathname.startsWith(child.path))
      ) {
        setOpenGroups((prev) => ({ ...prev, [item.key]: true }));
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const drawerWidth = isMobile
    ? DRAWER_WIDTH
    : collapsed
    ? COLLAPSED_WIDTH
    : DRAWER_WIDTH;

  const userDisplayName = loggedInUser
    ? loggedInUser.FullName || loggedInUser.Name || loggedInUser.ServiceNo || "User"
    : "User";

  const userServiceNo = loggedInUser ? loggedInUser.ServiceNo || "" : "";

  const userInitial = userDisplayName.charAt(0).toUpperCase();

  const showLabels = isMobile || !collapsed;

  const handleNavigate = (path) => {
    navigate(path);
    if (isMobile) onMobileClose();
  };

  const handleGroupToggle = (item) => {
    if (!isMobile && collapsed) {
      // Expand the rail first, then open the group so the sub-items are visible
      setCollapsed(false);
      setOpenGroups((prev) => ({ ...prev, [item.key]: true }));
      return;
    }
    setOpenGroups((prev) => ({ ...prev, [item.key]: !prev[item.key] }));
  };

  const renderNavItem = (item) => {
    if (item.children) {
      const isGroupActive = item.children.some(
        (child) => location.pathname === child.path
      );
      const isOpen = !!openGroups[item.key];

      return (
        <Box key={item.key}>
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <Tooltip
              title={!showLabels ? item.label : ""}
              placement="right"
              arrow
            >
              <ListItemButton
                onClick={() => handleGroupToggle(item)}
                sx={{
                  borderRadius: 2,
                  px: 1.5,
                  py: 1,
                  justifyContent: showLabels ? "flex-start" : "center",
                  backgroundColor: isGroupActive
                    ? "rgba(255,255,255,0.18)"
                    : "transparent",
                  "&:hover": {
                    backgroundColor: isGroupActive
                      ? "rgba(255,255,255,0.22)"
                      : "rgba(255,255,255,0.1)",
                  },
                  transition: "background-color 0.15s ease",
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isGroupActive ? "#fff" : "rgba(255,255,255,0.75)",
                    minWidth: showLabels ? 38 : 0,
                    justifyContent: "center",
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                {showLabels && (
                  <>
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: 14,
                        fontWeight: isGroupActive ? 600 : 400,
                        color: isGroupActive ? "#fff" : "rgba(255,255,255,0.85)",
                        noWrap: true,
                      }}
                    />
                    {isOpen ? (
                      <ExpandLessIcon
                        sx={{ color: "rgba(255,255,255,0.75)", fontSize: 20 }}
                      />
                    ) : (
                      <ExpandMoreIcon
                        sx={{ color: "rgba(255,255,255,0.75)", fontSize: 20 }}
                      />
                    )}
                  </>
                )}
              </ListItemButton>
            </Tooltip>
          </ListItem>

          {showLabels && (
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              <List disablePadding sx={{ pl: 1.5 }}>
                {item.children.map((child) => {
                  const isActive = location.pathname === child.path;
                  return (
                    <ListItem key={child.key} disablePadding sx={{ mb: 0.3 }}>
                      <ListItemButton
                        onClick={() => handleNavigate(child.path)}
                        sx={{
                          borderRadius: 2,
                          px: 1.5,
                          py: 0.75,
                          backgroundColor: isActive
                            ? "rgba(255,255,255,0.18)"
                            : "transparent",
                          "&:hover": {
                            backgroundColor: isActive
                              ? "rgba(255,255,255,0.22)"
                              : "rgba(255,255,255,0.1)",
                          },
                          transition: "background-color 0.15s ease",
                        }}
                      >
                        <ListItemIcon
                          sx={{
                            color: isActive ? "#fff" : "rgba(255,255,255,0.65)",
                            minWidth: 32,
                            justifyContent: "center",
                          }}
                        >
                          {child.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={child.label}
                          primaryTypographyProps={{
                            fontSize: 13,
                            fontWeight: isActive ? 600 : 400,
                            color: isActive ? "#fff" : "rgba(255,255,255,0.8)",
                            noWrap: true,
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  );
                })}
              </List>
            </Collapse>
          )}
        </Box>
      );
    }

    const isActive =
      location.pathname === item.path ||
      (item.path === "/dashboard" && location.pathname === "/");

    if (item.disabled) {
      return (
        <ListItem key={item.key} disablePadding sx={{ mb: 0.5 }}>
          <Tooltip
            title={showLabels ? "Coming soon" : item.label}
            placement="right"
            arrow
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                width: "100%",
                borderRadius: 2,
                px: 1.5,
                py: 1,
                justifyContent: showLabels ? "flex-start" : "center",
                cursor: "not-allowed",
                opacity: 0.45,
              }}
            >
              <ListItemIcon
                sx={{
                  color: "rgba(255,255,255,0.75)",
                  minWidth: showLabels ? 38 : 0,
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </ListItemIcon>
              {showLabels && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: 14,
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.85)",
                    noWrap: true,
                  }}
                />
              )}
            </Box>
          </Tooltip>
        </ListItem>
      );
    }

    return (
      <ListItem key={item.key} disablePadding sx={{ mb: 0.5 }}>
        <Tooltip title={!showLabels ? item.label : ""} placement="right" arrow>
          <ListItemButton
            onClick={() => handleNavigate(item.path)}
            sx={{
              borderRadius: 2,
              px: 1.5,
              py: 1,
              justifyContent: showLabels ? "flex-start" : "center",
              backgroundColor: isActive
                ? "rgba(255,255,255,0.18)"
                : "transparent",
              "&:hover": {
                backgroundColor: isActive
                  ? "rgba(255,255,255,0.22)"
                  : "rgba(255,255,255,0.1)",
              },
              transition: "background-color 0.15s ease",
            }}
          >
            <ListItemIcon
              sx={{
                color: isActive ? "#fff" : "rgba(255,255,255,0.75)",
                minWidth: showLabels ? 38 : 0,
                justifyContent: "center",
              }}
            >
              {item.icon}
            </ListItemIcon>
            {showLabels && (
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "#fff" : "rgba(255,255,255,0.85)",
                  noWrap: true,
                }}
              />
            )}
          </ListItemButton>
        </Tooltip>
      </ListItem>
    );
  };

  const drawerContent = (
    <>
      {/* Header: logo + collapse/close toggle */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: showLabels ? "space-between" : "center",
          px: showLabels ? 1.5 : 0,
          py: 1.5,
          minHeight: 64,
        }}
      >
        {showLabels && (
          <Box
            component="img"
            src={Textlogo}
            alt="BizTrack"
            sx={{ height: 96, objectFit: "contain" }}
          />
        )}
        <IconButton
          onClick={() =>
            isMobile ? onMobileClose() : setCollapsed((prev) => !prev)
          }
          sx={{ color: "#fff" }}
          size="small"
        >
          {isMobile ? (
            <CloseIcon />
          ) : collapsed ? (
            <MenuIcon />
          ) : (
            <ChevronLeftIcon />
          )}
        </IconButton>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.15)" }} />

      {/* User info */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: showLabels ? 2 : 0,
          py: 2,
          justifyContent: showLabels ? "flex-start" : "center",
        }}
      >
        <Avatar
          sx={{
            bgcolor: PRIMARY_DARK,
            width: 38,
            height: 38,
            fontSize: 16,
            fontWeight: 600,
            border: "2px solid rgba(255,255,255,0.3)",
            flexShrink: 0,
          }}
        >
          {userInitial}
        </Avatar>
        {showLabels && (
          <Box sx={{ overflow: "hidden" }}>
            <Typography
              variant="body2"
              fontWeight={600}
              noWrap
              sx={{ color: "#fff", lineHeight: 1.2 }}
            >
              {userDisplayName}
            </Typography>
            <Typography
              variant="caption"
              noWrap
              sx={{ color: "rgba(255,255,255,0.65)" }}
            >
              {userServiceNo}
            </Typography>
          </Box>
        )}
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.15)" }} />

      {/* Nav items */}
      <List
        sx={{
          flex: 1,
          pt: 1,
          px: 0.5,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {visibleNavItems.map((item) => renderNavItem(item))}
      </List>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.15)" }} />

      {/* Logout */}
      <List sx={{ pb: 1, px: 0.5 }}>
        <ListItem disablePadding>
          <Tooltip title={!showLabels ? "Logout" : ""} placement="right" arrow>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                borderRadius: 2,
                px: 1.5,
                py: 1,
                justifyContent: showLabels ? "flex-start" : "center",
                "&:hover": {
                  backgroundColor: "rgba(255,100,100,0.2)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: "rgba(255,255,255,0.75)",
                  minWidth: showLabels ? 38 : 0,
                  justifyContent: "center",
                }}
              >
                <LogoutIcon />
              </ListItemIcon>
              {showLabels && (
                <ListItemText
                  primary="Logout"
                  primaryTypographyProps={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.85)",
                  }}
                />
              )}
            </ListItemButton>
          </Tooltip>
        </ListItem>
      </List>
    </>
  );

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            backgroundColor: PRIMARY,
            color: "#fff",
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: PRIMARY,
          color: "#fff",
          transition: "width 0.25s ease",
          overflowX: "hidden",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default Slidebar;
