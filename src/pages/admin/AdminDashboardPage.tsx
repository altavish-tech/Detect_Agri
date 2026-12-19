import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  CircularProgress,
  Paper,
  Stack,
  Divider
} from '@mui/material';
import {
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  School as SchoolIcon
} from '@mui/icons-material';

interface Expert {
  id: number;
  user_id: number;
  name: string;
  email: string;
  phone: string;
  qualification: string;
  specialization: string;
  experience_years: number;
  organization: string;
  working_district: string;
  certification: string;
  approval_status: string;
  created_at: string;
}

interface Officer {
  id: number;
  user_id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  employee_id: string;
  assigned_district: string;
  state: string;
  jurisdiction: string;
  approval_status: string;
  created_at: string;
}

interface PendingApprovals {
  experts: Expert[];
  officers: Officer[];
  total: number;
}

export const AdminDashboardPage: React.FC = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [approvals, setApprovals] = useState<PendingApprovals | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Reject dialog state
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [rejectType, setRejectType] = useState<'expert' | 'officer'>('expert');
  const [rejectId, setRejectId] = useState<number | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  useEffect(() => {
    fetchPendingApprovals();
  }, []);

  const fetchPendingApprovals = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/auth/admin/pending-approvals', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        setApprovals(data.data);
      } else {
        setError(data.error || 'Failed to fetch pending approvals');
      }
    } catch (err) {
      console.error('Error fetching approvals:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveExpert = async (expertId: number) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/auth/admin/approve-expert/${expertId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Expert approved successfully!');
        fetchPendingApprovals(); // Refresh list
      } else {
        setError(data.error || 'Failed to approve expert');
      }
    } catch (err) {
      console.error('Error approving expert:', err);
      setError('Network error. Please try again.');
    }
  };

  const handleApproveOfficer = async (officerId: number) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/auth/admin/approve-officer/${officerId}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('Officer approved successfully!');
        fetchPendingApprovals(); // Refresh list
      } else {
        setError(data.error || 'Failed to approve officer');
      }
    } catch (err) {
      console.error('Error approving officer:', err);
      setError('Network error. Please try again.');
    }
  };

  const openRejectDialog = (type: 'expert' | 'officer', id: number) => {
    setRejectType(type);
    setRejectId(id);
    setRejectReason('');
    setRejectDialogOpen(true);
  };

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      setError('Please provide a rejection reason');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const endpoint = rejectType === 'expert'
        ? `http://localhost:5000/api/auth/admin/reject-expert/${rejectId}`
        : `http://localhost:5000/api/auth/admin/reject-officer/${rejectId}`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ reason: rejectReason })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess(`${rejectType === 'expert' ? 'Expert' : 'Officer'} rejected successfully!`);
        setRejectDialogOpen(false);
        fetchPendingApprovals(); // Refresh list
      } else {
        setError(data.error || 'Failed to reject');
      }
    } catch (err) {
      console.error('Error rejecting:', err);
      setError('Network error. Please try again.');
    }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
    setError(null);
    setSuccess(null);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage pending registrations and user approvals
        </Typography>
      </Box>

      {/* Alerts */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess(null)}>
          {success}
        </Alert>
      )}

      {/* Summary Cards */}
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ mb: 4 }}>
        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <PersonIcon sx={{ fontSize: 40, color: 'primary.main' }} />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                  {approvals?.experts.length || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pending Experts
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <BusinessIcon sx={{ fontSize: 40, color: 'success.main' }} />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                  {approvals?.officers.length || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Pending Officers
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1 }}>
          <CardContent>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <SchoolIcon sx={{ fontSize: 40, color: 'warning.main' }} />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 600 }}>
                  {approvals?.total || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Pending
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      {/* Tabs */}
      <Card>
        <Tabs value={currentTab} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label={`Pending Experts (${approvals?.experts.length || 0})`} />
          <Tab label={`Pending Officers (${approvals?.officers.length || 0})`} />
        </Tabs>

        {/* Expert Approvals Tab */}
        {currentTab === 0 && (
          <Box sx={{ p: 3 }}>
            {approvals?.experts.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="body1" color="text.secondary">
                  No pending expert registrations
                </Typography>
              </Box>
            ) : (
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Name</strong></TableCell>
                      <TableCell><strong>Contact</strong></TableCell>
                      <TableCell><strong>Qualification</strong></TableCell>
                      <TableCell><strong>Specialization</strong></TableCell>
                      <TableCell><strong>Experience</strong></TableCell>
                      <TableCell><strong>Organization</strong></TableCell>
                      <TableCell><strong>District</strong></TableCell>
                      <TableCell align="center"><strong>Actions</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {approvals?.experts.map((expert) => (
                      <TableRow key={expert.id} hover>
                        <TableCell>{expert.name}</TableCell>
                        <TableCell>
                          <Typography variant="body2">{expert.email}</Typography>
                          <Typography variant="caption" color="text.secondary">{expert.phone}</Typography>
                        </TableCell>
                        <TableCell>{expert.qualification}</TableCell>
                        <TableCell>{expert.specialization}</TableCell>
                        <TableCell>{expert.experience_years} years</TableCell>
                        <TableCell>{expert.organization}</TableCell>
                        <TableCell>{expert.working_district}</TableCell>
                        <TableCell align="center">
                          <Stack direction="row" spacing={1} sx={{ justifyContent: 'center' }}>
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              startIcon={<ApproveIcon />}
                              onClick={() => handleApproveExpert(expert.id)}
                            >
                              Approve
                            </Button>
                            <Button
                              size="small"
                              variant="outlined"
                              color="error"
                              startIcon={<RejectIcon />}
                              onClick={() => openRejectDialog('expert', expert.id)}
                            >
                              Reject
                            </Button>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        )}

        {/* Officer Approvals Tab */}
        {currentTab === 1 && (
          <Box sx={{ p: 3 }}>
            {approvals?.officers.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="body1" color="text.secondary">
                  No pending officer registrations
                </Typography>
              </Box>
            ) : (
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Name</strong></TableCell>
                      <TableCell><strong>Contact</strong></TableCell>
                      <TableCell><strong>Department</strong></TableCell>
                      <TableCell><strong>Designation</strong></TableCell>
                      <TableCell><strong>Employee ID</strong></TableCell>
                      <TableCell><strong>District</strong></TableCell>
                      <TableCell><strong>State</strong></TableCell>
                      <TableCell align="center"><strong>Actions</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {approvals?.officers.map((officer) => (
                      <TableRow key={officer.id} hover>
                        <TableCell>{officer.name}</TableCell>
                        <TableCell>
                          <Typography variant="body2">{officer.email}</Typography>
                          <Typography variant="caption" color="text.secondary">{officer.phone}</Typography>
                        </TableCell>
                        <TableCell>{officer.department}</TableCell>
                        <TableCell>{officer.designation}</TableCell>
                        <TableCell>{officer.employee_id}</TableCell>
                        <TableCell>{officer.assigned_district}</TableCell>
                        <TableCell>{officer.state}</TableCell>
                        <TableCell align="center">
                          <Stack direction="row" spacing={1} sx={{ justifyContent: 'center' }}>
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              startIcon={<ApproveIcon />}
                              onClick={() => handleApproveOfficer(officer.id)}
                            >
                              Approve
                            </Button>
                            <Button
                              size="small"
                              variant="outlined"
                              color="error"
                              startIcon={<RejectIcon />}
                              onClick={() => openRejectDialog('officer', officer.id)}
                            >
                              Reject
                            </Button>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        )}
      </Card>

      {/* Reject Dialog */}
      <Dialog open={rejectDialogOpen} onClose={() => setRejectDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Reject {rejectType === 'expert' ? 'Expert' : 'Officer'} Registration
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Please provide a reason for rejection. This will be communicated to the applicant.
          </Typography>
          <TextField
            autoFocus
            fullWidth
            multiline
            rows={4}
            label="Rejection Reason"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="e.g., Insufficient documentation, Invalid credentials, etc."
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRejectDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleReject}
            variant="contained"
            color="error"
            disabled={!rejectReason.trim()}
          >
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};
