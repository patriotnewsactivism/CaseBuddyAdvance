import React, { useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  FormHelperText,
  Autocomplete,
  Divider,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  LinearProgress,
  Alert,
  useTheme,
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Description as DescriptionIcon,
  Image as ImageIcon,
  VideoFile as VideoFileIcon,
  AudioFile as AudioFileIcon,
  PictureAsPdf as PictureAsPdfIcon,
  InsertDriveFile as InsertDriveFileIcon,
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import { uploadEvidence, selectAllTags } from '../../store/slices/evidenceSlice';
import { selectAllCases } from '../../store/slices/casesSlice';

const EvidenceUpload = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const allTags = useSelector(selectAllTags);
  const cases = useSelector(selectAllCases);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    caseId: '',
    type: '',
    tags: [],
    notes: '',
  });
  
  const [files, setFiles] = useState([]);
  const [newTag, setNewTag] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  
  // Mock cases if none exist in the store
  const displayedCases = cases.length > 0 ? cases : [
    { id: '1', name: 'Smith v. Johnson' },
    { id: '2', name: 'Estate of Williams' },
    { id: '3', name: 'Davis LLC v. Miller Corp' },
  ];
  
  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      name: file.name,
      size: file.size,
      type: getFileType(file.type),
    }));
    
    setFiles(prevFiles => [...prevFiles, ...newFiles]);
    
    // Auto-detect file type if not already set
    if (!formData.type && newFiles.length > 0) {
      setFormData(prev => ({
        ...prev,
        type: newFiles[0].type,
      }));
    }
  }, [formData.type]);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': [],
      'application/pdf': [],
      'application/msword': [],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [],
      'text/plain': [],
      'audio/*': [],
      'video/*': [],
    },
    multiple: true,
  });
  
  const getFileType = (mimeType) => {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType.startsWith('audio/')) return 'audio';
    if (mimeType === 'application/pdf') return 'pdf';
    if (mimeType === 'application/msword' || 
        mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      return 'document';
    }
    return 'document';
  };
  
  const getFileIcon = (type) => {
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
  
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    
    // Clear error when field is updated
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: '',
      });
    }
  };
  
  const handleTagsChange = (event, newValue) => {
    setFormData({
      ...formData,
      tags: newValue,
    });
  };
  
  const handleAddTag = () => {
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData({
        ...formData,
        tags: [...formData.tags, newTag],
      });
      setNewTag('');
    }
  };
  
  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    
    // Revoke object URL to avoid memory leaks
    if (newFiles[index].preview) {
      URL.revokeObjectURL(newFiles[index].preview);
    }
    
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };
  
  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }
    
    if (!formData.caseId) {
      errors.caseId = 'Case is required';
    }
    
    if (!formData.type) {
      errors.type = 'Type is required';
    }
    
    if (files.length === 0) {
      errors.files = 'At least one file is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setUploading(true);
    
    // Simulate upload progress
    const timer = setInterval(() => {
      setUploadProgress((oldProgress) => {
        const newProgress = Math.min(oldProgress + 10, 100);
        if (newProgress === 100) {
          clearInterval(timer);
        }
        return newProgress;
      });
    }, 500);
    
    try {
      // In a real app, this would upload the files to a server
      // For now, we'll simulate a successful upload
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Dispatch action to add evidence to store
      files.forEach(fileData => {
        dispatch(uploadEvidence({
          name: formData.name,
          description: formData.description,
          caseId: formData.caseId,
          type: formData.type,
          tags: formData.tags,
          notes: formData.notes,
          fileUrl: URL.createObjectURL(fileData.file),
          thumbnailUrl: fileData.preview,
        }));
      });
      
      setUploadSuccess(true);
      
      // Reset form after successful upload
      setTimeout(() => {
        navigate('/evidence');
      }, 1500);
    } catch (error) {
      console.error('Upload failed:', error);
      setFormErrors({
        ...formErrors,
        submit: 'Upload failed. Please try again.',
      });
      setUploading(false);
      setUploadProgress(0);
    }
  };
  
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Upload Evidence
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Add new evidence to your case library.
        </Typography>
      </Box>
      
      {uploadSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Evidence uploaded successfully!
        </Alert>
      )}
      
      {formErrors.submit && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {formErrors.submit}
        </Alert>
      )}
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              mb: 3,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Evidence Details
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Evidence Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  error={!!formErrors.name}
                  helperText={formErrors.name}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required error={!!formErrors.caseId}>
                  <InputLabel id="case-select-label">Case</InputLabel>
                  <Select
                    labelId="case-select-label"
                    id="case-select"
                    name="caseId"
                    value={formData.caseId}
                    label="Case"
                    onChange={handleInputChange}
                  >
                    {displayedCases.map((caseItem) => (
                      <MenuItem key={caseItem.id} value={caseItem.id}>
                        {caseItem.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {formErrors.caseId && <FormHelperText>{formErrors.caseId}</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required error={!!formErrors.type}>
                  <InputLabel id="type-select-label">Evidence Type</InputLabel>
                  <Select
                    labelId="type-select-label"
                    id="type-select"
                    name="type"
                    value={formData.type}
                    label="Evidence Type"
                    onChange={handleInputChange}
                  >
                    <MenuItem value="document">Document</MenuItem>
                    <MenuItem value="image">Image</MenuItem>
                    <MenuItem value="video">Video</MenuItem>
                    <MenuItem value="audio">Audio</MenuItem>
                    <MenuItem value="pdf">PDF</MenuItem>
                    <MenuItem value="physical">Physical Evidence</MenuItem>
                  </Select>
                  {formErrors.type && <FormHelperText>{formErrors.type}</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  multiline
                  rows={3}
                />
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  multiple
                  id="tags-filled"
                  options={allTags}
                  freeSolo
                  value={formData.tags}
                  onChange={handleTagsChange}
                  renderTags={(value, getTagProps) =>
                    value.map((option, index) => (
                      <Chip
                        variant="outlined"
                        label={option}
                        {...getTagProps({ index })}
                      />
                    ))
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Tags"
                      placeholder="Add tags"
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  multiline
                  rows={3}
                />
              </Grid>
            </Grid>
          </Paper>
          
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              mb: 3,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Upload Files
            </Typography>
            
            <Box
              {...getRootProps()}
              sx={{
                border: `2px dashed ${isDragActive ? theme.palette.primary.main : theme.palette.divider}`,
                borderRadius: 2,
                p: 3,
                textAlign: 'center',
                bgcolor: isDragActive ? alpha(theme.palette.primary.main, 0.05) : 'background.paper',
                cursor: 'pointer',
                mb: 3,
              }}
            >
              <input {...getInputProps()} />
              <CloudUploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>
                Drag & drop files here
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                or click to browse files
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Supported formats: Images, PDFs, Documents, Audio, Video
              </Typography>
              {formErrors.files && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {formErrors.files}
                </Typography>
              )}
            </Box>
            
            {files.length > 0 && (
              <Box>
                <Typography variant="subtitle1" gutterBottom>
                  Selected Files ({files.length})
                </Typography>
                <Grid container spacing={2}>
                  {files.map((file, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 1,
                        }}
                      >
                        {file.preview ? (
                          <CardMedia
                            component="img"
                            height="100"
                            image={file.preview}
                            alt={file.name}
                            sx={{ objectFit: 'cover' }}
                          />
                        ) : (
                          <Box
                            sx={{
                              height: 100,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              bgcolor: theme.palette.grey[100],
                            }}
                          >
                            {getFileIcon(file.type)}
                          </Box>
                        )}
                        <CardContent sx={{ py: 1 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box sx={{ overflow: 'hidden' }}>
                              <Typography variant="body2" noWrap title={file.name}>
                                {file.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {formatFileSize(file.size)}
                              </Typography>
                            </Box>
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveFile(index)}
                              color="error"
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              position: 'sticky',
              top: 24,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Upload Summary
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Evidence Name
              </Typography>
              <Typography variant="body1">
                {formData.name || 'Not specified'}
              </Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Case
              </Typography>
              <Typography variant="body1">
                {formData.caseId ? displayedCases.find(c => c.id === formData.caseId)?.name : 'Not selected'}
              </Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Evidence Type
              </Typography>
              <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>
                {formData.type || 'Not specified'}
              </Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Files
              </Typography>
              <Typography variant="body1">
                {files.length} file{files.length !== 1 ? 's' : ''} selected
              </Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Tags
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {formData.tags.length > 0 ? (
                  formData.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                    />
                  ))
                ) : (
                  <Typography variant="body1">No tags</Typography>
                )}
              </Box>
            </Box>
            
            {uploading && (
              <Box sx={{ width: '100%', mb: 2 }}>
                <LinearProgress variant="determinate" value={uploadProgress} />
                <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'center' }}>
                  Uploading... {uploadProgress}%
                </Typography>
              </Box>
            )}
            
            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleSubmit}
              disabled={uploading}
              sx={{ mb: 2 }}
            >
              {uploading ? 'Uploading...' : 'Upload Evidence'}
            </Button>
            
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate('/evidence')}
              disabled={uploading}
            >
              Cancel
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

// Add missing alpha function
const alpha = (color, value) => {
  return color + Math.round(value * 255).toString(16).padStart(2, '0');
};

export default EvidenceUpload;