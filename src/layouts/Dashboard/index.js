import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Paper, Typography, Grid, Chip, Avatar } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupsIcon from "@mui/icons-material/Groups";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import ApartmentIcon from "@mui/icons-material/Apartment";
import CakeIcon from "@mui/icons-material/Cake";
import WorkHistoryIcon from "@mui/icons-material/WorkHistory";
import PlaceIcon from "@mui/icons-material/Place";
import MilitaryTechIcon from "@mui/icons-material/MilitaryTech";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import FactCheckIcon from "@mui/icons-material/FactCheck";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import PercentIcon from "@mui/icons-material/Percent";
import CakeOutlinedIcon from "@mui/icons-material/CakeOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import PageHeader from "../../Components/PageHeader/PageHeader";
import StatCard from "../../Components/StatCard/StatCard";

import { getEmployeeList } from "../../action/Employee";
import { getDepartmentList } from "../../action/Department";
import { getDesignationList } from "../../action/Designation";
import { getEmployeeCategoryList } from "../../action/EmployeeCategory";
import { getGradeList } from "../../action/Grade";
import { getLocationList } from "../../action/Location";
import { getShiftList } from "../../action/Shift";
import { getBankList } from "../../action/Bank";
import { getBranchList } from "../../action/Branch";

import { toCodeMap, pick, getRowName, getRowCode } from "../../utils/masterDataUtils";
import { mapEmployeeRow, buildLookups } from "../../utils/employeeMapper";
import { ATTENDANCE } from "../HumanResource/AttendanceDetails";
import { INITIAL_LEAVE_REQUESTS } from "../HumanResource/LeaveDetails";

const BANK_ID_KEYS = ["HBD_BANK_ID", "BankId", "bankId"];
const BANK_NAME_KEYS = ["HBD_BANK_NAME", "BankName", "bankName"];
const BRANCH_BANKID_KEYS = ["BankId", "bankId", "p_bankId", "HBD_BANK_ID"];

const PRIMARY = "#1B5C20";
const PALETTE = ["#1B5C20", "#2E7D32", "#66BB6A", "#B26A00", "#1565C0", "#8E24AA", "#C0392B", "#00838F"];

const GENDERS = [
  { value: "M", label: "Male" },
  { value: "F", label: "Female" },
];

const countBy = (arr, field) => {
  const counts = {};
  arr.forEach((item) => {
    let key = item[field];

    if (!key || key === "-") {
      key = "Unassigned";
    }

    // const key = item[field] || "Unassigned";
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
};

const calcAge = (dob) => {
  if (!dob) return null;
  const birth = new Date(dob);
  if (isNaN(birth.getTime())) return null;
  const diff = Date.now() - birth.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
};

const ChartCard = ({ title, icon, children }) => (
  <Paper elevation={0} sx={{ p: 2.5, borderRadius: 3, border: "1px solid #EAEAEA", height: "100%" }}>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
      {icon}
      <Typography variant="subtitle1" fontWeight={700} color={PRIMARY}>
        {title}
      </Typography>
    </Box>
    {children}
  </Paper>
);

const Dashboard = () => {
  const dispatch = useDispatch();

  const employeeState = useSelector((s) => s.employee);
  const departmentState = useSelector((s) => s.department);
  const designationState = useSelector((s) => s.designation);
  const categoryState = useSelector((s) => s.employeeCategory);
  const gradeState = useSelector((s) => s.grade);
  const locationState = useSelector((s) => s.location);
  const shiftState = useSelector((s) => s.shift);
  const bankState = useSelector((s) => s.bank);
  const branchState = useSelector((s) => s.branch);

  useEffect(() => {
    dispatch(getEmployeeList()).catch(() => {});
    dispatch(getDepartmentList()).catch(() => {});
    dispatch(getDesignationList()).catch(() => {});
    dispatch(getEmployeeCategoryList()).catch(() => {});
    dispatch(getGradeList()).catch(() => {});
    dispatch(getLocationList()).catch(() => {});
    dispatch(getShiftList()).catch(() => {});
    dispatch(getBankList()).catch(() => {});
    dispatch(getBranchList()).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lookups = useMemo(
    () =>
      buildLookups({
        departments: departmentState.list,
        designations: designationState.list,
        grades: gradeState.list,
        locations: locationState.list,
        categories: categoryState.list,
        shifts: shiftState.list,
        banks: bankState.list,
      }),
    [departmentState.list, designationState.list, gradeState.list, locationState.list, categoryState.list, shiftState.list, bankState.list]
  );

  const codeMaps = useMemo(() => ({ gender: toCodeMap(GENDERS) }), []);

  const employees = useMemo(
    () =>
      (employeeState.list || []).map((row) => {
        const mapped = mapEmployeeRow(row, lookups, codeMaps);
        return { ...mapped, age: calcAge(mapped.dob) };
      }),
    [employeeState.list, lookups, codeMaps]
  );

  const total = employees.length;
  const activeCount = employees.filter((e) => e.status === "Active").length;
  const departments = new Set(employees.map((e) => e.department)).size;
  const maleCount = employees.filter((e) => e.gender === "Male").length;
  const femaleCount = employees.filter((e) => e.gender === "Female").length;
  const employeesWithAge = employees.filter((e) => e.age);
  const avgAge = employeesWithAge.length
    ? Math.round(employeesWithAge.reduce((sum, e) => sum + e.age, 0) / employeesWithAge.length)
    : 0;

  const byCategory = countBy(employees, "employmentCategory");
  const byLocation = countBy(employees, "location").sort((a, b) => b.value - a.value);
  const byGrade = countBy(employees, "grade").sort((a, b) => b.value - a.value);
  const byShift = countBy(employees, "shift").sort((a, b) => b.value - a.value);
  const byGender = [
    { name: "Male", value: maleCount },
    { name: "Female", value: femaleCount },
  ];

  const bankNameById = useMemo(() => {
    const map = {};
    (bankState.list || []).forEach((b) => {
      const id = String(pick(b, BANK_ID_KEYS, ""));
      if (id) map[id] = getRowName(b, BANK_NAME_KEYS) || getRowCode(b, []) || "Unnamed Bank";
    });
    return map;
  }, [bankState.list]);

  const byBank = useMemo(() => {
    const counts = {};
    (branchState.list || []).forEach((br) => {
      const bankId = String(pick(br, BRANCH_BANKID_KEYS, ""));
      const name = bankNameById[bankId] || "Unmatched Bank";
      counts[name] = (counts[name] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [branchState.list, bankNameById]);

  const byAttendanceStatus = countBy(ATTENDANCE, "status").sort((a, b) => b.value - a.value);
  const attendancePresentToday = ATTENDANCE.filter((a) => a.status === "Present" || a.status === "Late").length;
  const attendanceRateToday = ATTENDANCE.length
    ? Math.round((attendancePresentToday / ATTENDANCE.length) * 100)
    : 0;

  const byLeaveType = countBy(INITIAL_LEAVE_REQUESTS, "type").sort((a, b) => b.value - a.value);
  const byLeaveStatus = countBy(INITIAL_LEAVE_REQUESTS, "status");

  // ---- Age group analysis ----
  const AGE_BUCKETS = [
    { label: "Under 25", min: 0, max: 24 },
    { label: "25–34", min: 25, max: 34 },
    { label: "35–44", min: 35, max: 44 },
    { label: "45–54", min: 45, max: 54 },
    { label: "55+", min: 55, max: 200 },
  ];
  const byAgeGroup = AGE_BUCKETS.map((bucket) => ({
    name: bucket.label,
    value: employeesWithAge.filter((e) => e.age >= bucket.min && e.age <= bucket.max).length,
  }));

  // ---- Joining vs Leaving trend ----
  // Note: the employee master only carries a join date and an Active/Inactive
  // status flag - there's no separate exit/termination date in the source
  // data - so "Leaving" here is shown as the Inactive headcount, while
  // "Joining" is a real year-by-year trend built from each employee's join date.
  const joiningByYear = useMemo(() => {
    const counts = {};
    employees.forEach((e) => {
      if (!e.joinDate) return;
      const year = new Date(e.joinDate).getFullYear();
      if (isNaN(year)) return;
      counts[year] = (counts[year] || 0) + 1;
    });
    return Object.keys(counts)
      .sort()
      .map((year) => ({ name: year, Joined: counts[year] }));
  }, [employees]);
  const inactiveCount = employees.filter((e) => e.status === "Inactive").length;

  const recentJoiners = [...employees]
    .filter((e) => e.joinDate)
    .sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))
    .slice(0, 5);

  return (
    <Box>
      <PageHeader
        icon={<DashboardIcon sx={{ color: PRIMARY, fontSize: 28 }} />}
        title="Dashboard"
        subtitle="Ceylon Coco Infresh (Pvt) Ltd — HR overview at a glance."
      />

      {/* Hero summary strip */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3 },
          mb: 3,
          borderRadius: 3,
          background: `linear-gradient(135deg, ${PRIMARY} 0%, #2E7D32 60%, #66BB6A 100%)`,
          color: "#fff",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h6" fontWeight={700}>
            Welcome back
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            {total} employees across {departments} departments · {activeCount} active today
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: { xs: 2, sm: 4 }, flexWrap: "wrap" }}>
          {[
            { label: "Total Employees", value: total },
            // { label: "Banks", value: bankState.list.length },
            // { label: "Branches", value: branchState.list.length },
          ].map((item) => (
            <Box key={item.label} sx={{ textAlign: "center" }}>
              <Typography variant="h5" fontWeight={800} lineHeight={1.2}>
                {item.value}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.85 }}>
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>

      {/* Employee overview */}
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={6} sm={6}>
          <StatCard icon={<GroupsIcon />} label="Total Employees" value={total} />
        </Grid>
        <Grid item xs={6} sm={6}>
          <StatCard icon={<HowToRegIcon />} label="Active" value={activeCount} color="#2E7D32" />
        </Grid>
        {/* <Grid item xs={6} sm={3}>
          <StatCard icon={<ApartmentIcon />} label="Departments" value={departments} color="#1565C0" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard icon={<CakeIcon />} label="Average Age" value={avgAge || "-"} color="#B26A00" />
        </Grid> */}
      </Grid>

      {/* Master-data overview stat cards removed to keep the top of the dashboard focused on core HR metrics. */}


      {/* Headcount by Location / Grade - moved up */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* <Grid item xs={12} md={6}>
          <ChartCard title="Headcount by Location" icon={<PlaceIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={byLocation} layout="vertical" margin={{ left: 24, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#00838F" radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid> */}

        <Grid item xs={12} md={16}>
          <ChartCard title="Headcount by Grade" icon={<MilitaryTechIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={byGrade} layout="vertical" margin={{ left: 24, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#C0392B" radius={[0, 6, 6, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Age group analysis */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <ChartCard title="Age Group Analysis" icon={<CakeOutlinedIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={byAgeGroup} margin={{ top: 8, right: 16, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" name="Employees" fill="#B26A00" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        {/* Employee joining vs leaving */}
        <Grid item xs={12} md={6}>
          <ChartCard title="Employee Joining Trend" icon={<TrendingUpIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={joiningByYear} margin={{ top: 8, right: 16, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="Joined" fill="#2E7D32" radius={[6, 6, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
            <Typography variant="caption" color="#8A8A8A" sx={{ display: "block", mt: 1 }}>
              {inactiveCount} employee{inactiveCount === 1 ? "" : "s"} currently marked Inactive (left).
            </Typography>
          </ChartCard>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={7}>
          <ChartCard title="Employment Category" icon={<GroupsIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                {/* <Pie data={byCategory} dataKey="value" nameKey="name" outerRadius={90} label> */}
                <Pie
                  data={byCategory}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  labelLine={false}
                  label={({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
                    const RADIAN = Math.PI / 180;
                    const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);

                    return (
                      <text
                        x={x}
                        y={y}
                        fill="#fff"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={16}
                        fontWeight={600}
                      >
                        {value}
                      </text>
                    );
                  }}
                >
                  {byCategory.map((_, i) => (
                    <Cell key={i} fill={PALETTE[(i + 3) % PALETTE.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} md={5}>
          <ChartCard title="Gender Split" icon={<GroupsIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                {/* <Pie data={byGender} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}> */}
                <Pie
                  data={byGender}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={2}
                  labelLine={false}
                  label={({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
                    const RADIAN = Math.PI / 180;
                    const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);

                    return (
                      <text
                        x={x}
                        y={y}
                        fill="#fff"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={16}
                        fontWeight={600}
                      >
                        {value}
                      </text>
                    );
                  }}
                >
                  {byGender.map((_, i) => (
                    <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Attendance overview - loaded from the same hardcoded records shown on the Attendance Details screen */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={7}>
          <ChartCard title="Attendance Today" icon={<FactCheckIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byAttendanceStatus} margin={{ top: 8, right: 16, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" name="Employees" radius={[6, 6, 0, 0]} barSize={44}>
                  {byAttendanceStatus.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={
                        entry.name === "Present"
                          ? "#2E7D32"
                          : entry.name === "Late"
                          ? "#B26A00"
                          : entry.name === "On Leave"
                          ? "#1565C0"
                          : "#C0392B"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} md={5}>
          <ChartCard title="Attendance Rate" icon={<PercentIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 240 }}>
              <Typography variant="h2" fontWeight={800} color={PRIMARY}>
                {attendanceRateToday}%
              </Typography>
              <Typography variant="body2" color="#8A8A8A" sx={{ mt: 1 }}>
                {attendancePresentToday} of {ATTENDANCE.length} employees present or late today
              </Typography>
            </Box>
          </ChartCard>
        </Grid>
      </Grid>

      {/* Leave overview - loaded from the same hardcoded records shown on the Leave Details screen */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <ChartCard title="Leave Requests by Type" icon={<EventBusyIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byLeaveType} layout="vertical" margin={{ left: 24, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="name" width={130} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#8E24AA" radius={[0, 6, 6, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} md={6}>
          <ChartCard title="Leave Requests by Status" icon={<EventBusyIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={240}>
              {/* <PieChart>
                <Pie data={byLeaveStatus} dataKey="value" nameKey="name" outerRadius={85} label>
                  {byLeaveStatus.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={
                        entry.name === "Approved"
                          ? "#2E7D32"
                          : entry.name === "Pending"
                          ? "#B26A00"
                          : "#C0392B"
                      }
                    />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart> */}

              <PieChart>
              <Pie
                data={byLeaveStatus}
                dataKey="value"
                nameKey="name"
                outerRadius={85}
                labelLine={false}
                label={({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
                  const RADIAN = Math.PI / 180;
                  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
                  const x = cx + radius * Math.cos(-midAngle * RADIAN);
                  const y = cy + radius * Math.sin(-midAngle * RADIAN);

                  return (
                    <text
                      x={x}
                      y={y}
                      fill="#fff"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={16}
                      fontWeight={600}
                    >
                      {value}
                    </text>
                  );
                }}
              >
                {byLeaveStatus.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={
                      entry.name === "Approved"
                        ? "#2E7D32"
                        : entry.name === "Pending"
                        ? "#B26A00"
                        : "#C0392B"
                    }
                  />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={5}>
          <ChartCard title="Employees by Shift" icon={<AccessTimeIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                {/* <Pie data={byShift} dataKey="value" nameKey="name" outerRadius={85} label> */}
                <Pie
                  data={byShift}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={85}
                  labelLine={false}
                  label={({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
                    const RADIAN = Math.PI / 180;
                    const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);

                    return (
                      <text
                        x={x}
                        y={y}
                        fill="#fff"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={16}
                        fontWeight={600}
                      >
                        {value}
                      </text>
                    );
                  }}
                >
                  {byShift.map((_, i) => (
                    <Cell key={i} fill={PALETTE[(i + 2) % PALETTE.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Grid>

        <Grid item xs={12} md={7}>
          <ChartCard title="Recent Joiners" icon={<WorkHistoryIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
            {recentJoiners.length === 0 && (
              <Typography variant="body2" color="#8A8A8A" sx={{ py: 2 }}>
                No employees found.
              </Typography>
            )}
            {recentJoiners.map((e) => (
              <Box
                key={e.empNo || e.id}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  py: 1,
                  borderBottom: "1px solid #F2F2F2",
                }}
              >
                <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: PRIMARY }}>
                  {(e.name || "?").split(" ").pop().charAt(0)}
                </Avatar>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography variant="body2" fontWeight={600} noWrap>
                    {e.name}
                  </Typography>
                  <Typography variant="caption" color="#8A8A8A" noWrap>
                    {e.designation}
                  </Typography>
                </Box>
                <Chip size="small" label={e.joinDate} sx={{ backgroundColor: "#F2F7F2", color: PRIMARY, fontWeight: 600 }} />
              </Box>
            ))}
          </ChartCard>
        </Grid>
      </Grid>

      {/* Bank Branches by Bank - moved to the bottom */}
      {byBank.length > 0 && (
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <ChartCard title="No of Branches by Bank" icon={<AccountBalanceIcon sx={{ color: PRIMARY, fontSize: 20 }} />}>
              <ResponsiveContainer width="100%" height={Math.max(220, byBank.length * 42)}>
                <BarChart data={byBank} layout="vertical" margin={{ left: 24, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis type="category" dataKey="name" width={180} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" name="Branches" fill="#1565C0" radius={[0, 6, 6, 0]} barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default Dashboard;
