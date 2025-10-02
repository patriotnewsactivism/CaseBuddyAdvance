import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Divider,
  Typography,
  Avatar,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Gavel as GavelIcon,
  Description as DescriptionIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  ExpandLess,
  ExpandMore,
  Psychology as PsychologyIcon,
  FolderSpecial as FolderSpecialIcon,
  EventNote as EventNoteIcon,
  School as SchoolIcon,
  Settings as SettingsIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { selectUser } from '../../store/slices/userSlice';

const drawerWidth = 260;

const Sidebar = ({ open, onToggle }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(selectUser);
  
  const [openMenus, setOpenMenus] = useState({
    cases: true,
    evidence: false,
    ai: false,
    filings: false,
    guides: false,
  });

  const handleMenuToggle = (menu) => {
    setOpenMenus({
      ...openMenus,
      [menu]: !openMenus[menu],
    });
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleNavigate = (path) => {
    navigate(path);
    if (isMobile) {
      onToggle();
    }
  };

  const menuItems = [
    {
      title: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/dashboard',
      onClick: () => handleNavigate('/dashboard'),
    },
    {
      title: 'Cases',
      icon: <GavelIcon />,
      hasSubmenu: true,
      open: openMenus.cases,
      onClick: () => handleMenuToggle('cases'),
      submenu: [
        {
          title: 'All Cases',
          path: '/cases',
          onClick: () => handleNavigate('/cases'),
        },
        {
          title: 'Case Timeline',
          path: '/cases/timeline',
          onClick: () => handleNavigate('/cases/timeline'),
        },
        {
          title: 'Case Details',
          path: '/cases/details',
          onClick: () => handleNavigate('/cases/details'),
        },
      ],
    },
    {
      title: 'Evidence',
      icon: <FolderSpecialIcon />,
      hasSubmenu: true,
      open: openMenus.evidence,
      onClick: () => handleMenuToggle('evidence'),
      submenu: [
        {
          title: 'Evidence Library',
          path: '/evidence',
          onClick: () => handleNavigate('/evidence'),
        },
        {
          title: 'Upload Evidence',
          path: '/evidence/upload',
          onClick: () => handleNavigate('/evidence/upload'),
        },
        {
          title: 'Evidence Analysis',
          path: '/evidence/analysis',
          onClick: () => handleNavigate('/evidence/analysis'),
        },
      ],
    },
    {
      title: 'AI Tools',
      icon: <PsychologyIcon />,
      hasSubmenu: true,
      open: openMenus.ai,
      onClick: () => handleMenuToggle('ai'),
      submenu: [
        {
          title: 'Document Analysis',
          path: '/ai/document-analysis',
          onClick: () => handleNavigate('/ai/document-analysis'),
        },
        {
          title: 'Strategy Simulator',
          path: '/ai/strategy',
          onClick: () => handleNavigate('/ai/strategy'),
        },
        {
          title: 'Trial Outcome Predictor',
          path: '/ai/trial-simulator',
          onClick: () => handleNavigate('/ai/trial-simulator'),
        },
      ],
    },
    {
      title: 'Filings',
      icon: <DescriptionIcon />,
      hasSubmenu: true,
      open: openMenus.filings,
      onClick: () => handleMenuToggle('filings'),
      submenu: [
        {
          title: 'All Filings',
          path: '/filings',
          onClick: () => handleNavigate('/filings'),
        },
        {
          title: 'Templates',
          path: '/filings/templates',
          onClick: () => handleNavigate('/filings/templates'),
        },
        {
          title: 'Deadlines',
          path: '/filings/deadlines',
          onClick: () => handleNavigate('/filings/deadlines'),
        },
      ],
    },
    {
      title: 'Witnesses',
      icon: <PeopleIcon />,
      path: '/witnesses',
      onClick: () => handleNavigate('/witnesses'),
    },
    {
      title: 'Tasks',
      icon: <AssignmentIcon />,
      path: '/tasks',
      onClick: () => handleNavigate('/tasks'),
    },
    {
      title: 'Calendar',
      icon: <EventNoteIcon />,
      path: '/calendar',
      onClick: () => handleNavigate('/calendar'),
    },
    {
      title: 'Legal Guides',
      icon: <SchoolIcon />,
      hasSubmenu: true,
      open: openMenus.guides,
      onClick: () => handleMenuToggle('guides'),
      submenu: [
        {
          title: 'Deposition Guide',
          path: '/guides/depositions',
          onClick: () => handleNavigate('/guides/depositions'),
        },
        {
          title: 'Courtroom Etiquette',
          path: '/guides/courtroom',
          onClick: () => handleNavigate('/guides/courtroom'),
        },
        {
          title: 'Evidence Rules',
          path: '/guides/evidence-rules',
          onClick: () => handleNavigate('/guides/evidence-rules'),
        },
        {
          title: 'Cross-Examination',
          path: '/guides/cross-examination',
          onClick: () => handleNavigate('/guides/cross-examination'),
        },
      ],
    },
    {
      title: 'Settings',
      icon: <SettingsIcon />,
      path: '/settings',
      onClick: () => handleNavigate('/settings'),
    },
  ];

  const drawer = (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 2,
          backgroundColor: 'primary.dark',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <GavelIcon sx={{ color: 'white', mr: 1 }} />
          <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
            CaseBuddy
          </Typography>
        </Box>
        {isMobile && (
          <IconButton onClick={onToggle} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        )}
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
            {user?.name?.charAt(0) || 'U'}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 'medium' }}>
              {user?.name || 'Demo User'}
            </Typography>
            <Typography variant="caption" sx={{ color: 'grey.400' }}>
              {user?.role === 'attorney' ? 'Attorney' : 'Legal Professional'}
            </Typography>
          </Box>
        </Box>
      </Box>
      <Divider sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)' }} />
      <List sx={{ pt: 0 }}>
        {menuItems.map((item, index) => (
          <React.Fragment key={item.title}>
            <ListItem disablePadding>
              <ListItemButton
                onClick={item.onClick}
                selected={!item.hasSubmenu && isActive(item.path)}
                sx={{
                  py: 1,
                  minHeight: 48,
                  color: 'white',
                  '&.Mui-selected': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    },
                  },
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.title} />
                {item.hasSubmenu && (item.open ? <ExpandLess /> : <ExpandMore />)}
              </ListItemButton>
            </ListItem>
            {item.hasSubmenu && (
              <Collapse in={item.open} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.submenu.map((subItem) => (
                    <ListItemButton
                      key={subItem.title}
                      onClick={subItem.onClick}
                      selected={isActive(subItem.path)}
                      sx={{
                        py: 1,
                        pl: 6,
                        minHeight: 40,
                        color: 'white',
                        '&.Mui-selected': {
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                          },
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    >
                      <ListItemText 
                        primary={subItem.title} 
                        primaryTypographyProps={{ 
                          variant: 'body2',
                          sx: { fontWeight: isActive(subItem.path) ? 'medium' : 'normal' }
                        }} 
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Box sx={{ p: 2, mt: 2 }}>
        <Typography variant="caption" sx={{ color: 'grey.500' }}>
          CaseBuddy v1.0.0
        </Typography>
      </Box>
    </>
  );

  return (
    <>
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={open}
          onClose={onToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: theme.palette.primary.main,
            },
          }}
        >
          {drawer}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: theme.palette.primary.main,
              borderRight: 'none',
            },
          }}
        >
          {drawer}
        </Drawer>
      )}
    </>
  );
};

export default Sidebar;