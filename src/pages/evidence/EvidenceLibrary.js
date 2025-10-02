import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  CardActions,
  Button,
  Chip,
  TextField,
  InputAdornment,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Tabs,
  Tab,
  Divider,
  FormControl,
  InputLabel,
  Select,
  Tooltip,
  useTheme,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  Visibility as VisibilityIcon,
  Description as DescriptionIcon,
  Image as ImageIcon,
  VideoFile as VideoFileIcon,
  AudioFile as AudioFileIcon,
  PictureAsPdf as PictureAsPdfIcon,
  InsertDriveFile as InsertDriveFileIcon,
  Psychology as PsychologyIcon,
} from '@mui/icons-material';
import {
  selectFilteredEvidence,
  selectAllTags,
  setFilter,
  clearFilter,
  setSearchTerm,
  deleteEvidence,
  analyzeEvidence,
} from '../../store/slices/evidenceSlice';
import { selectAllCases } from '../../store/slices/casesSlice';

const EvidenceLibrary = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const evidence = useSelector(selectFilteredEvidence);
  const allTags = useSelector(selectAllTags);
  const cases = useSelector(selectAllCases);
  
  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCase, setSelectedCase] = useState('all');
  const [anchorElFilter, setAnchorElFilter] = useState(null);
  const [anchorElActions, setAnchorElActions] = useState(null);
  const [selectedEvidenceId, setSelectedEvidenceId] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewingEvidence, setViewingEvidence] = useState(null);
  
  // Mock evidence data if none exists in the store
  const mockEvidence = [
    {
      id: '1',
      name: 'Witness Statement - John Smith',
      type: 'document',
      description: 'Sworn statement from key witness John Smith describing the events of January 15, 2025.',
      fileUrl: '/mock-files/statement.pdf',
      thumbnailUrl: '',
      uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      caseId: '1',
      tags: ['document', 'testimony', 'important'],
    },
    {
      id: '2',
      name: 'Accident Scene Photo',
      type: 'image',
      description: 'Photograph of the accident scene taken by investigating officer.',
      fileUrl: '/mock-files/accident.jpg',
      thumbnailUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=300&auto=format&fit=crop',
      uploadedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      caseId: '1',
      tags: ['photo', 'physical', 'important'],
    },
    {
      id: '3',
      name: 'Contract Agreement',
      type: 'document',
      description: 'Signed contract between plaintiff and defendant dated March 10, 2024.',
      fileUrl: '/mock-files/contract.pdf',
      thumbnailUrl: '',
      uploadedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      caseId: '2',
      tags: ['document', 'contract', 'important'],
    },
    {
      id: '4',
      name: 'Expert Testimony Recording',
      type: 'audio',
      description: 'Audio recording of expert witness testimony from deposition.',
      fileUrl: '/mock-files/testimony.mp3',
      thumbnailUrl: '',
      uploadedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      caseId: '3',
      tags: ['audio', 'testimony', 'expert'],
    },
    {
      id: '5',
      name: 'Security Camera Footage',
      type: 'video',
      description: 'Security camera footage from the lobby showing the incident.',
      fileUrl: '/mock-files/security.mp4',
      thumbnailUrl: 'https://images.unsplash.com/photo-1576344444573-7e5d6bf8b2f0?q=80&w=300&auto=format&fit=crop',
      uploadedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
      caseId: '1',
      tags: ['video', 'digital', 'important'],
    },
    {
      id: '6',
      name: 'Medical Report',
      type: 'document',
      description: 'Medical evaluation report from Dr. Johnson regarding plaintiff injuries.',
      fileUrl: '/mock-files/medical.pdf',
      thumbnailUrl: '',
      uploadedAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
      caseId: '2',
      tags: ['document', 'medical', 'expert'],
    },
  ];
  
  const displayedEvidence = evidence.length > 0 ? evidence : mockEvidence;
  
  useEffect(() => {
    // Set search term in Redux when search query changes
    dispatch(setSearchTerm(searchQuery));
  }, [searchQuery, dispatch]);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    
    // Filter by type based on tab
    switch (newValue) {
      case 1:
        dispatch(setFilter('document'));
        break;
      case 2:
        dispatch(setFilter('photo'));
        break;
      case 3:
        dispatch(setFilter('video'));
        break;
      case 4:
        dispatch(setFilter('audio'));
        break;
      default:
        dispatch(clearFilter());
    }
  };
  
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };
  
  const handleCaseChange = (event) => {
    setSelectedCase(event.target.value);
    // In a real app, this would filter evidence by case ID
  };
  
  const handleFilterClick = (event) => {
    setAnchorElFilter(event.currentTarget);
  };
  
  const handleFilterClose = () => {
    setAnchorElFilter(null);
  };
  
  const handleFilterByTag = (tag) => {
    dispatch(setFilter(tag));
    handleFilterClose();
  };
  
  const handleClearFilters = () => {
    dispatch(clearFilter());
    setSearchQuery('');
    setSelectedCase('all');
    setTabValue(0);
    handleFilterClose();
  };
  
  const handleEvidenceActionClick = (event, evidenceId) => {
    setSelectedEvidenceId(evidenceId);
    setAnchorElActions(event.currentTarget);
  };
  
  const handleEvidenceActionClose = () => {
    setAnchorElActions(null);
  };
  
  const handleViewEvidence = () => {
    const selectedEvidence = displayedEvidence.find(item => item.id === selectedEvidenceId);
    setViewingEvidence(selectedEvidence);
    setViewDialogOpen(true);
    handleEvidenceActionClose();
  };
  
  const handleEditEvidence = () => {
    // Navigate to edit page with the evidence ID
    navigate(`/evidence/edit/${selectedEvidenceId}`);
    handleEvidenceActionClose();
  };
  
  const handleAnalyzeEvidence = () => {
    dispatch(analyzeEvidence(selectedEvidenceId));
    navigate(`/evidence/analysis/${selectedEvidenceId}`);
    handleEvidenceActionClose();
  };
  
  const handleDeleteDialogOpen = () => {
    setDeleteDialogOpen(true);
    handleEvidenceActionClose();
  };
  
  const handleDeleteDialogClose = () => {
    setDeleteDialogOpen(false);
  };
  
  const handleDeleteEvidence = () => {
    dispatch(deleteEvidence(selectedEvidenceId));
    setDeleteDialogOpen(false);
  };
  
  const handleViewDialogClose = () => {
    setViewDialogOpen(false);
    setViewingEvidence(null);
  };
  
  const getEvidenceIcon = (type) => {
    switch (type) {
      case 'document':
        return <DescriptionIcon sx={{ fontSize: 40 }} />;
      case 'image':
        return <ImageIcon sx={{ fontSize: 40 }} />;
      case 'video':
        return <VideoFileIcon sx={{ fontSize: 40 }} />;
      case 'audio':
        return <AudioFileIcon sx={{ fontSize: 40 }} />;
      case 'pdf':
        return <PictureAsPdfIcon sx={{ fontSize: 40 }} />;
      default:
        return <InsertDriveFileIcon sx={{ fontSize: 40 }} />;
    }
  };
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  const getCaseName = (caseId) => {
    const caseItem = cases.find(c => c.id === caseId);
    return caseItem ? caseItem.name : 'Unknown Case';
  };
  
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Evidence Library
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage and organize all case evidence in one secure location.
        </Typography>
      </Box>
      
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 4,
          borderRadius: 2,
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              fullWidth
              placeholder="Search evidence..."
              value={searchQuery}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              size="small"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel id="case-select-label">Case</InputLabel>
              <Select
                labelId="case-select-label"
                id="case-select"
                value={selectedCase}
                label="Case"
                onChange={handleCaseChange}
              >
                <MenuItem value="all">All Cases</MenuItem>
                {cases.map((caseItem) => (
                  <MenuItem key={caseItem.id} value={caseItem.id}>
                    {caseItem.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              onClick={handleFilterClick}
              fullWidth
              sx={{ height: '40px' }}
            >
              Filter by Tag
            </Button>
            <Menu
              anchorEl={anchorElFilter}
              open={Boolean(anchorElFilter)}
              onClose={handleFilterClose}
            >
              {allTags.map((tag) => (
                <MenuItem key={tag} onClick={() => handleFilterByTag(tag)}>
                  <ListItemText primary={tag} />
                </MenuItem>
              ))}
              <Divider />
              <MenuItem onClick={handleClearFilters}>
                <ListItemText primary="Clear Filters" />
              </MenuItem>
            </Menu>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate('/evidence/upload')}
              fullWidth
              sx={{ height: '40px' }}
            >
              Add Evidence
            </Button>
          </Grid>
        </Grid>
      </Paper>
      
      <Box sx={{ mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="All" />
          <Tab label="Documents" />
          <Tab label="Photos" />
          <Tab label="Videos" />
          <Tab label="Audio" />
        </Tabs>
      </Box>
      
      <Grid container spacing={3}>
        {displayedEvidence.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
            <Card
              elevation={0}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                },
              }}
            >
              <CardActionArea onClick={() => {
                setSelectedEvidenceId(item.id);
                setViewingEvidence(item);
                setViewDialogOpen(true);
              }}>
                {item.thumbnailUrl ? (
                  <CardMedia
                    component="img"
                    height="140"
                    image={item.thumbnailUrl}
                    alt={item.name}
                  />
                ) : (
                  <Box
                    sx={{
                      height: 140,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: theme.palette.grey[100],
                      color: theme.palette.text.secondary,
                    }}
                  >
                    {getEvidenceIcon(item.type)}
                  </Box>
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="subtitle1" component="h3" gutterBottom noWrap>
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    mb: 1,
                  }}>
                    {item.description}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1 }}>
                    {item.tags.slice(0, 3).map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{ fontSize: '0.7rem' }}
                      />
                    ))}
                    {item.tags.length > 3 && (
                      <Chip
                        label={`+${item.tags.length - 3}`}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '0.7rem' }}
                      />
                    )}
                  </Box>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Added: {formatDate(item.uploadedAt)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Case: {getCaseName(item.caseId)}
                  </Typography>
                </CardContent>
              </CardActionArea>
              <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                <Button
                  size="small"
                  startIcon={<VisibilityIcon />}
                  onClick={() => {
                    setSelectedEvidenceId(item.id);
                    setViewingEvidence(item);
                    setViewDialogOpen(true);
                  }}
                >
                  View
                </Button>
                <IconButton
                  size="small"
                  onClick={(e) => handleEvidenceActionClick(e, item.id)}
                >
                  <MoreVertIcon />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      {/* Evidence Actions Menu */}
      <Menu
        anchorEl={anchorElActions}
        open={Boolean(anchorElActions)}
        onClose={handleEvidenceActionClose}
      >
        <MenuItem onClick={handleViewEvidence}>
          <ListItemIcon>
            <VisibilityIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="View Details" />
        </MenuItem>
        <MenuItem onClick={handleEditEvidence}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Edit" />
        </MenuItem>
        <MenuItem onClick={handleAnalyzeEvidence}>
          <ListItemIcon>
            <PsychologyIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="AI Analysis" />
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <DownloadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Download" />
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <ShareIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Share" />
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleDeleteDialogOpen} sx={{ color: 'error.main' }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText primary="Delete" />
        </MenuItem>
      </Menu>
      
      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteDialogClose}
      >
        <DialogTitle>Delete Evidence</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this evidence? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>Cancel</Button>
          <Button onClick={handleDeleteEvidence} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* View Evidence Dialog */}
      {viewingEvidence && (
        <Dialog
          open={viewDialogOpen}
          onClose={handleViewDialogClose}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            {viewingEvidence.name}
            <IconButton
              aria-label="close"
              onClick={handleViewDialogClose}
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
              }}
            >
              <MoreVertIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                {viewingEvidence.thumbnailUrl ? (
                  <Box
                    component="img"
                    src={viewingEvidence.thumbnailUrl}
                    alt={viewingEvidence.name}
                    sx={{
                      width: '100%',
                      borderRadius: 1,
                      mb: 2,
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      height: 200,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: theme.palette.grey[100],
                      color: theme.palette.text.secondary,
                      borderRadius: 1,
                      mb: 2,
                    }}
                  >
                    {getEvidenceIcon(viewingEvidence.type)}
                  </Box>
                )}
                <Typography variant="subtitle2" gutterBottom>
                  Tags
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                  {viewingEvidence.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                    />
                  ))}
                </Box>
                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  fullWidth
                  sx={{ mb: 1 }}
                >
                  Download
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PsychologyIcon />}
                  fullWidth
                  onClick={() => {
                    dispatch(analyzeEvidence(viewingEvidence.id));
                    handleViewDialogClose();
                    navigate(`/evidence/analysis/${viewingEvidence.id}`);
                  }}
                >
                  AI Analysis
                </Button>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" gutterBottom>
                  Description
                </Typography>
                <Typography variant="body2" paragraph>
                  {viewingEvidence.description}
                </Typography>
                <Typography variant="subtitle2" gutterBottom>
                  Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Type
                    </Typography>
                    <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>
                      {viewingEvidence.type}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Added On
                    </Typography>
                    <Typography variant="body1">
                      {formatDate(viewingEvidence.uploadedAt)}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      Case
                    </Typography>
                    <Typography variant="body1">
                      {getCaseName(viewingEvidence.caseId)}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">
                      File ID
                    </Typography>
                    <Typography variant="body1">
                      {viewingEvidence.id}
                    </Typography>
                  </Grid>
                </Grid>
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle2" gutterBottom>
                  Related Evidence
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  No related evidence found.
                </Typography>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleViewDialogClose}>Close</Button>
            <Button 
              onClick={() => {
                handleViewDialogClose();
                navigate(`/evidence/edit/${viewingEvidence.id}`);
              }}
              color="primary"
            >
              Edit
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
};

export default EvidenceLibrary;