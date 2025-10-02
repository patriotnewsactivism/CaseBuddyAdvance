import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Badge,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon,
  Avatar,
  Tooltip,
  InputBase,
  alpha,
  useTheme,
  useMediaQuery,
  Button,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon,
  AccountCircle,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Help as HelpIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
} from '@mui/icons-material';
import { logout, selectUser } from '../../store/slices/userSlice';
import { selectUpcomingDeadlines } from '../../store/slices/filingsSlice';

const Header = ({ onSidebarToggle }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const upcomingDeadlines = useSelector(selectUpcomingDeadlines);
  
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [anchorElNotifications, setAnchorElNotifications] = useState(null);
  
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  
  const handleOpenNotificationsMenu = (event) => {
    setAnchorElNotifications(event.currentTarget);
  };
  
  const handleCloseNotificationsMenu = () => {
    setAnchorElNotifications(null);
  };
  
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    handleCloseUserMenu();
  };
  
  const handleSettings = () => {
    navigate('/settings');
    handleCloseUserMenu();
  };
  
  const handleHelp = () => {
    navigate('/help');
    handleCloseUserMenu();
  };

  const handleNotificationClick = (deadlineId) => {
    navigate(`/filings/deadlines/${deadlineId}`);
    handleCloseNotificationsMenu();
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: 'background.paper',
        color: 'text.primary',
        boxShadow: '0px 1px 4px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Toolbar>
        {isMobile && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onSidebarToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}
        
        {isMobile && (
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ display: { xs: 'block', md: 'none' }, fontWeight: 'bold' }}
          >
            CaseBuddy
          </Typography>
        )}
        
        <Box sx={{ flexGrow: 1 }} />
        
        <Box sx={{ 
          position: 'relative',
          borderRadius: theme.shape.borderRadius,
          backgroundColor: alpha(theme.palette.common.black, 0.05),
          '&:hover': {
            backgroundColor: alpha(theme.palette.common.black, 0.1),
          },
          marginRight: theme.spacing(2),
          marginLeft: 0,
          width: '100%',
          maxWidth: '400px',
          display: { xs: 'none', sm: 'block' }
        }}>
          <Box sx={{ 
            padding: theme.spacing(0, 2), 
            height: '100%', 
            position: 'absolute', 
            pointerEvents: 'none', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}>
            <SearchIcon />
          </Box>
          <InputBase
            placeholder="Search cases, evidence, filings..."
            sx={{
              color: 'inherit',
              padding: theme.spacing(1, 1, 1, 0),
              paddingLeft: `calc(1em + ${theme.spacing(4)})`,
              transition: theme.transitions.create('width'),
              width: '100%',
            }}
          />
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title="Notifications">
            <IconButton 
              color="inherit" 
              onClick={handleOpenNotificationsMenu}
              sx={{ mr: 1 }}
            >
              <Badge badgeContent={upcomingDeadlines?.length || 0} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
          
          <Menu
            sx={{ mt: '45px' }}
            id="notifications-menu"
            anchorEl={anchorElNotifications}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorElNotifications)}
            onClose={handleCloseNotificationsMenu}
          >
            <Typography sx={{ p: 2, fontWeight: 'medium' }}>Notifications</Typography>
            <Divider />
            {upcomingDeadlines && upcomingDeadlines.length > 0 ? (
              upcomingDeadlines.slice(0, 5).map((deadline) => (
                <MenuItem key={deadline.id} onClick={() => handleNotificationClick(deadline.id)}>
                  <Box sx={{ py: 1 }}>
                    <Typography variant="subtitle2">{deadline.title}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Due: {new Date(deadline.date).toLocaleDateString()}
                    </Typography>
                  </Box>
                </MenuItem>
              ))
            ) : (
              <MenuItem>
                <Typography variant="body2">No new notifications</Typography>
              </MenuItem>
            )}
            <Divider />
            <MenuItem onClick={() => navigate('/filings/deadlines')}>
              <Typography variant="body2" color="primary">View all deadlines</Typography>
            </MenuItem>
          </Menu>
          
          <Tooltip title="Account settings">
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, ml: 1 }}>
              <Avatar sx={{ bgcolor: theme.palette.secondary.main }}>
                {user?.name?.charAt(0) || 'U'}
              </Avatar>
            </IconButton>
          </Tooltip>
          
          <Menu
            sx={{ mt: '45px' }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          >
            <Box sx={{ px: 2, py: 1 }}>
              <Typography variant="subtitle1">{user?.name || 'Demo User'}</Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email || 'demo@example.com'}
              </Typography>
            </Box>
            <Divider />
            <MenuItem onClick={handleSettings}>
              <ListItemIcon>
                <SettingsIcon fontSize="small" />
              </ListItemIcon>
              Settings
            </MenuItem>
            <MenuItem onClick={handleHelp}>
              <ListItemIcon>
                <HelpIcon fontSize="small" />
              </ListItemIcon>
              Help & Support
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;