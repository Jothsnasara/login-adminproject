import React from "react";
import { Box, Typography, Button, TextField, Table, TableHead, TableBody, TableRow, TableCell, Avatar, Chip } from "@mui/material";
import { Edit, Delete, Group, CheckCircle, AdminPanelSettings, People } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const users = [
  { name: "Jane Smith", email: "jane@example.com", phone: "9876543210", role: "Project Manager", status: "Active", joinDate: "15/06/2025" },
  { name: "Mike Johnson", email: "mike@example.com", phone: "9123456780", role: "Team Member", status: "Active", joinDate: "20/08/2025" },
  { name: "Sarah Williams", email: "sarah@example.com", phone: "9988776655", role: "Team Member", status: "Inactive", joinDate: "10/03/2025" },
  { name: "Robert Brown", email: "9012345678", phone: "9012345678", role: "Team Member", status: "Active", joinDate: "01/11/2025" },
];

const roleColors = {
  "Project Manager": "#DDEAFE",
  "Team Member": "#D1FAE5",
  Admin: "#EDE9FE",
};

const statusColors = {
  Active: "#D1FAE5",
  Inactive: "#FEE2E2",
};

export default function UserManagement() {
  const navigate = useNavigate();

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box>
          <Typography 
  variant="h4" 
  sx={{ fontWeight: 600, mb: 1, color: "#000" }} // <-- force black color
>
  User Management
</Typography>

          <Typography variant="body2" color="text.secondary">Manage system users and their roles</Typography>
        </Box>
        <Button 
          variant="contained"
          startIcon={<People />}
          sx={{ 
            backgroundColor: "#2563EB", 
            "&:hover": { backgroundColor: "#1D4ED8" }, 
            transition: "all 0.2s ease-in-out", 
            "&:active": { transform: "scale(0.95)" } 
          }}
          onClick={() => navigate("/register")}
        >
          Add New User
        </Button>
      </Box>

      {/* Stats Cards */}
      <Box sx={{ display: "flex", gap: 2, mb: 4, flexWrap: "wrap" }}>
        <Box sx={{ flex: 1, minWidth: 150, p: 2, bgcolor: "#DDEAFE", borderRadius: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <Group sx={{ color: "#2563EB" }} />
          <Box>
            <Typography variant="caption" sx={{ color: "#000" }}>Total Users</Typography>
            <Typography variant="h6" sx={{ color: "#000" }}>{users.length}</Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1, minWidth: 150, p: 2, bgcolor: "#D1FAE5", borderRadius: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <CheckCircle sx={{ color: "#16A34A" }} />
          <Box>
            <Typography variant="caption" sx={{ color: "#000" }}>Active Users</Typography>
            <Typography variant="h6" sx={{ color: "#000" }}>{users.filter(u => u.status === "Active").length}</Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1, minWidth: 150, p: 2, bgcolor: "#EDE9FE", borderRadius: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <AdminPanelSettings sx={{ color: "#8B5CF6" }} />
          <Box>
            <Typography variant="caption" sx={{ color: "#000" }}>Admins</Typography>
            <Typography variant="h6" sx={{ color: "#000" }}>{users.filter(u => u.role === "Admin").length}</Typography>
          </Box>
        </Box>
        <Box sx={{ flex: 1, minWidth: 150, p: 2, bgcolor: "#FFEDD5", borderRadius: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <People sx={{ color: "#F59E0B" }} />
          <Box>
            <Typography variant="caption" sx={{ color: "#000" }}>Project Managers</Typography>
            <Typography variant="h6" sx={{ color: "#000" }}>{users.filter(u => u.role === "Project Manager").length}</Typography>
          </Box>
        </Box>
      </Box>

      {/* Search */}
      <Box sx={{ mb: 2 }}>
        <TextField 
          fullWidth
          placeholder="Search users by name or email..." 
          variant="outlined" 
          size="small" 
          sx={{ backgroundColor: "#fff", borderRadius: 1 }}
        />
      </Box>

      {/* Users Table */}
      <Table sx={{ bgcolor: "#fff", borderRadius: 2, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone No</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Join Date</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user, index) => (
            <TableRow key={index}>
              <TableCell sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Avatar sx={{ bgcolor: "#2563EB" }}>{user.name[0]}</Avatar>
                {user.name}
              </TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.phone}</TableCell>
              <TableCell>
                <Chip 
                  label={user.role}
                  size="small"
                  sx={{ bgcolor: roleColors[user.role] || "#E5E7EB", fontWeight: 500 }}
                />
              </TableCell>
              <TableCell>
                <Chip 
                  label={user.status}
                  size="small"
                  sx={{ bgcolor: statusColors[user.status], fontWeight: 500 }}
                />
              </TableCell>
              <TableCell>{user.joinDate}</TableCell>
              <TableCell align="center">
                <Button size="small">
                  <Edit sx={{ color: "#2563EB" }} />
                </Button>
                <Button size="small">
                  <Delete sx={{ color: "#EF4444" }} />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
