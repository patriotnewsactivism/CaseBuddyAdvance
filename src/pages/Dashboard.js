import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Chip,
  Avatar,
  IconButton,
  LinearProgress,
  useTheme,
} from '@mui/material';
import {
  Gavel as GavelIcon,
  Description as DescriptionIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  EventNote as EventNoteIcon,
  FolderSpecial as FolderSpecialIcon,
  Psychology as PsychologyIcon,
  Add as AddIcon,
  ArrowForward as ArrowForwardIcon,
  MoreVert as MoreVertIcon,
  AccessTime as AccessTimeIcon,
  CalendarToday as CalendarTodayIcon,
  AssignmentLate as AssignmentLateIcon,
  AssignmentTurnedIn as AssignmentTurnedInIcon,
} from '@mui/icons-material';
import { selectUser } from '../store/slices/userSlice';
import { selectAllCases } from '../store/slices/casesSlice';
import { selectUpcomingDeadlines } from '../store/slices/filingsSlice';
import { selectUpcomingTasks } from '../store/slices/tasksSlice';
import { selectAllWitnesses } from '../store/slices/witnessesSlice';
import { selectAllEvidence } from '../store/slices/evidenceSlice';

const Dashboard = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const cases = useSelector(selectAllCases);
  const upcomingDeadlines = useSelector(selectUpcomingDeadlines);
  const upcomingTasks = useSelector(selectUpcomingTasks);
  const witnesses = useSelector(selectAllWitnesses);
  const evidence = useSelector(selectAllEvidence);
  
  // Mock data for the dashboard
  const activeCases = cases.length > 0 ? cases : [
    { id: '1', name: 'Smith v. Johnson', status: 'active', court: 'Superior Court', caseNumber: 'CV-2025-123456', updatedAt: new Date().toISOString() },
    { id: '2', name: 'Estate of Williams', status: 'active', court: 'Probate Court', caseNumber: 'PR-2025-789012', updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
    { id: '3', name: 'Davis LLC v. Miller Corp', status: 'active', court: 'Federal District Court', caseNumber: 'FDC-2025-345678', updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
  ];
  
  const deadlines = upcomingDeadlines.length > 0 ? upcomingDeadlines : [
    { id: '1', title: 'File Motion to Dismiss', date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), caseId: '1', priority: 'high' },
    { id: '2', title: 'Submit Discovery Responses', date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(), caseId: '3', priority: 'medium' },
    { id: '3', title: 'File Pre-Trial Brief', date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), caseId: '2', priority: 'high' },
  ];
  
  const tasks = upcomingTasks.length > 0 ? upcomingTasks : [
    { id: '1', title: 'Review client documents', status: 'in_progress', priority: 'high', dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(), caseId: '1' },
    { id: '2', title: 'Prepare witness questions', status: 'pending', priority: 'medium', dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), caseId: '3' },
    { id: '3', title: 'Research legal precedents', status: 'in_progress', priority: 'high', dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(), caseId: '2' },
    { id: '4', title: 'Draft settlement proposal', status: 'pending', priority: 'medium', dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), caseId: '1' },
  ];
  
  const caseStats = {
    active: activeCases.length,
    total: activeCases.length + 2, // Adding mock closed cases
    evidenceCount: evidence.length > 0 ? evidence.length : 24,
    witnessCount: witnesses.length > 0 ? witnesses.length : 8,
    completedTasks: 12,
    totalTasks: tasks.length + 12,
  };
  
  const recentActivity = [
    { id: '1', type: 'evidence', action: 'uploaded', item: 'Witness Statement - John Doe', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), caseId: '1' },
    { id: '2', type: 'task', action: 'completed', item: 'Review deposition transcript', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), caseId: '3' },
    { id: '3', type: 'filing', action: 'created', item: 'Motion for Summary Judgment', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), caseId: '2' },
    { id: '4', type: 'ai', action: 'analyzed', item: 'Contract Analysis Report', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), caseId: '1' },
  ];
  
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return theme.palette.error.main;
      case 'medium':
        return theme.palette.warning.main;
      case 'low':
        return theme.palette.info.main;
      default:
        return theme.palette.info.main;
    }
  };
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return theme.palette.success.main;
      case 'in_progress':
        return theme.palette.warning.main;
      case 'pending':
        return theme.palette.info.main;
      default:
        return theme.palette.info.main;
    }
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    
    if (diffDay > 0) {
      return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    } else if (diffHour > 0) {
      return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
    } else if (diffMin > 0) {
      return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };
  
  const getActivityIcon = (type) => {
    switch (type) {
      case 'evidence':
        return <FolderSpecialIcon color="primary" />;
      case 'task':
        return <AssignmentIcon color="success" />;
      case 'filing':
        return <DescriptionIcon color="secondary" />;
      case 'ai':
        return <PsychologyIcon color="info" />;
      default:
        return <EventNoteIcon />;
    }
  };
  
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome back, {user?.name || 'Attorney'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's an overview of your cases and upcoming tasks.
        </Typography>
      </Box>
      
      <Grid container spacing={3}>
        {/* Case Statistics */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              bgcolor: theme.palette.primary.main,
              color: 'white',
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Case Overview</Typography>
              <GavelIcon />
            </Box>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 'medium' }}>
                    {caseStats.active}
                  </Typography>
                  <Typography variant="body2">Active Cases</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="h3" sx={{ fontWeight: 'medium' }}>
                    {caseStats.total}
                  </Typography>
                  <Typography variant="body2">Total Cases</Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.2)' }} />
              </Grid>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 'medium' }}>
                    {caseStats.evidenceCount}
                  </Typography>
                  <Typography variant="body2">Evidence Items</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 'medium' }}>
                    {caseStats.witnessCount}
                  </Typography>
                  <Typography variant="body2">Witnesses</Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ mt: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Task Completion</Typography>
                    <Typography variant="body2">
                      {caseStats.completedTasks}/{caseStats.totalTasks}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={(caseStats.completedTasks / caseStats.totalTasks) * 100}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: 'white',
                      },
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
        
        {/* Active Cases */}
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Active Cases</Typography>
              <Button
                size="small"
                endIcon={<AddIcon />}
                onClick={() => navigate('/cases')}
              >
                New Case
              </Button>
            </Box>
            <List sx={{ width: '100%' }}>
              {activeCases.map((caseItem, index) => (
                <React.Fragment key={caseItem.id}>
                  {index > 0 && <Divider component="li" />}
                  <ListItem
                    alignItems="flex-start"
                    secondaryAction={
                      <IconButton edge="end" aria-label="more" onClick={() => navigate(`/cases/${caseItem.id}`)}>
                        <ArrowForwardIcon />
                      </IconButton>
                    }
                    sx={{ py: 1.5 }}
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 32, height: 32 }}>
                        <GavelIcon sx={{ fontSize: 18 }} />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                          {caseItem.name}
                        </Typography>
                      }
                      secondary={
                        <React.Fragment>
                          <Typography variant="body2" color="text.secondary" component="span">
                            {caseItem.court} • Case #{caseItem.caseNumber}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                            <AccessTimeIcon sx={{ fontSize: 14, mr: 0.5, color: 'text.disabled' }} />
                            <Typography variant="caption" color="text.disabled">
                              Updated {formatTimeAgo(caseItem.updatedAt)}
                            </Typography>
                          </Box>
                        </React.Fragment>
                      }
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Button
                variant="outlined"
                size="small"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate('/cases')}
              >
                View All Cases
              </Button>
            </Box>
          </Paper>
        </Grid>
        
        {/* Upcoming Deadlines */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Upcoming Deadlines</Typography>
              <Button
                size="small"
                endIcon={<AddIcon />}
                onClick={() => navigate('/filings/deadlines')}
              >
                Add Deadline
              </Button>
            </Box>
            <List sx={{ width: '100%' }}>
              {deadlines.map((deadline, index) => (
                <React.Fragment key={deadline.id}>
                  {index > 0 && <Divider component="li" />}
                  <ListItem
                    alignItems="flex-start"
                    secondaryAction={
                      <Chip
                        size="small"
                        label={deadline.priority}
                        sx={{
                          bgcolor: getPriorityColor(deadline.priority) + '20',
                          color: getPriorityColor(deadline.priority),
                          fontWeight: 'medium',
                        }}
                      />
                    }
                    sx={{ py: 1.5 }}
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Avatar sx={{ bgcolor: theme.palette.error.light, width: 32, height: 32 }}>
                        <AssignmentLateIcon sx={{ fontSize: 18 }} />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                          {deadline.title}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                          <CalendarTodayIcon sx={{ fontSize: 14, mr: 0.5, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            Due {formatDate(deadline.date)}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Button
                variant="outlined"
                size="small"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate('/filings/deadlines')}
              >
                View All Deadlines
              </Button>
            </Box>
          </Paper>
        </Grid>
        
        {/* Tasks */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Tasks</Typography>
              <Button
                size="small"
                endIcon={<AddIcon />}
                onClick={() => navigate('/tasks')}
              >
                Add Task
              </Button>
            </Box>
            <List sx={{ width: '100%' }}>
              {tasks.map((task, index) => (
                <React.Fragment key={task.id}>
                  {index > 0 && <Divider component="li" />}
                  <ListItem
                    alignItems="flex-start"
                    secondaryAction={
                      <Chip
                        size="small"
                        label={task.status === 'in_progress' ? 'In Progress' : task.status}
                        sx={{
                          bgcolor: getStatusColor(task.status) + '20',
                          color: getStatusColor(task.status),
                          fontWeight: 'medium',
                          textTransform: 'capitalize',
                        }}
                      />
                    }
                    sx={{ py: 1.5 }}
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <Avatar sx={{ bgcolor: theme.palette.warning.light, width: 32, height: 32 }}>
                        <AssignmentIcon sx={{ fontSize: 18 }} />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                          {task.title}
                        </Typography>
                      }
                      secondary={
                        <Box sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                          <CalendarTodayIcon sx={{ fontSize: 14, mr: 0.5, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            Due {formatDate(task.dueDate)}
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Button
                variant="outlined"
                size="small"
                endIcon={<ArrowForwardIcon />}
                onClick={() => navigate('/tasks')}
              >
                View All Tasks
              </Button>
            </Box>
          </Paper>
        </Grid>
        
        {/* Quick Actions */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Typography variant="h6" sx={{ mb: 2 }}>Quick Actions</Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Card
                  sx={{
                    bgcolor: theme.palette.primary.light,
                    color: 'white',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    <FolderSpecialIcon sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                      Upload Evidence
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button
                      size="small"
                      sx={{ color: 'white' }}
                      onClick={() => navigate('/evidence/upload')}
                    >
                      Upload
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card
                  sx={{
                    bgcolor: theme.palette.secondary.light,
                    color: 'white',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    <DescriptionIcon sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                      Create Filing
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button
                      size="small"
                      sx={{ color: 'white' }}
                      onClick={() => navigate('/filings/templates')}
                    >
                      Create
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card
                  sx={{
                    bgcolor: theme.palette.success.light,
                    color: 'white',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    <PeopleIcon sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                      Add Witness
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button
                      size="small"
                      sx={{ color: 'white' }}
                      onClick={() => navigate('/witnesses')}
                    >
                      Add
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card
                  sx={{
                    bgcolor: theme.palette.info.light,
                    color: 'white',
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    <PsychologyIcon sx={{ fontSize: 32, mb: 1 }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                      AI Analysis
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button
                      size="small"
                      sx={{ color: 'white' }}
                      onClick={() => navigate('/ai/document-analysis')}
                    >
                      Analyze
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
        
        {/* Recent Activity */}
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Typography variant="h6" sx={{ mb: 2 }}>Recent Activity</Typography>
            <List sx={{ width: '100%' }}>
              {recentActivity.map((activity, index) => (
                <React.Fragment key={activity.id}>
                  {index > 0 && <Divider component="li" />}
                  <ListItem
                    alignItems="flex-start"
                    sx={{ py: 1.5 }}
                  >
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      {getActivityIcon(activity.type)}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                          {activity.item}
                        </Typography>
                      }
                      secondary={
                        <React.Fragment>
                          <Typography variant="body2" color="text.secondary" component="span">
                            {activity.action.charAt(0).toUpperCase() + activity.action.slice(1)} {formatTimeAgo(activity.timestamp)}
                          </Typography>
                        </React.Fragment>
                      }
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;