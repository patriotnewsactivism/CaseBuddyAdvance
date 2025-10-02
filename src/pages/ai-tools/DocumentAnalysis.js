import React, { useState, useCallback, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Card,
  CardContent,
  CardActions,
  Divider,
  TextField,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Alert,
  IconButton,
  Tooltip,
  useTheme,
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  Psychology as PsychologyIcon,
  Description as DescriptionIcon,
  CheckCircle as CheckCircleIcon,
  Delete as DeleteIcon,
  InsertDriveFile as InsertDriveFileIcon,
  PictureAsPdf as PictureAsPdfIcon,
  Image as ImageIcon,
  ArrowForward as ArrowForwardIcon,
  ContentCopy as ContentCopyIcon,
  Save as SaveIcon,
  Summarize as SummarizeIcon,
  Person as PersonIcon,
  Lightbulb as LightbulbIcon,
  FormatQuote as FormatQuoteIcon,
  Gavel as GavelIcon,
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import { analyzeDocument, selectDocumentAnalyses, updateDocumentAnalysisNotes } from '../../store/slices/aiToolsSlice';
import { selectAllCases } from '../../store/slices/casesSlice';

const DocumentAnalysis = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const documentAnalyses = useSelector(selectDocumentAnalyses);
  const cases = useSelector(selectAllCases);
  
  const [activeStep, setActiveStep] = useState(0);
  const [files, setFiles] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const [userNotes, setUserNotes] = useState('');
  const [copied, setCopied] = useState(false);
  
  // Mock analyses if none exist in the store
  const mockAnalyses = [
    {
      id: '1',
      documentId: 'doc-1',
      documentName: 'Contract Agreement.pdf',
      summary: 'This contract agreement between Smith Corp and Johnson LLC outlines the terms of a software development project. The agreement specifies a 12-month timeline with three major deliverables, payment terms of $150,000 in four installments, and includes clauses for confidentiality, intellectual property rights, and dispute resolution. The contract contains a non-compete clause restricting Johnson LLC from working with Smith Corp\'s direct competitors for 24 months after project completion.',
      keyPoints: [
        '12-month project timeline with three deliverables',
        'Total payment of $150,000 in four installments',
        'Strong confidentiality and IP protection clauses',
        '24-month non-compete restriction',
        'Arbitration required before litigation for disputes',
      ],
      entities: [
        { name: 'Smith Corp', type: 'ORGANIZATION', relevance: 'High' },
        { name: 'Johnson LLC', type: 'ORGANIZATION', relevance: 'High' },
        { name: '$150,000', type: 'MONEY', relevance: 'High' },
        { name: '12 months', type: 'DURATION', relevance: 'Medium' },
        { name: '24 months', type: 'DURATION', relevance: 'Medium' },
      ],
      sentiment: {
        overall: 'neutral',
        confidence: 0.85,
        keySegments: [
          { text: 'Failure to deliver on schedule will result in penalties', sentiment: 'negative', confidence: 0.78 },
          { text: 'Both parties agree to work collaboratively', sentiment: 'positive', confidence: 0.82 },
        ]
      },
      legalConcepts: [
        'Non-compete clause',
        'Intellectual property rights',
        'Confidentiality agreement',
        'Arbitration clause',
        'Liquidated damages',
      ],
      suggestedActions: [
        'Review non-compete duration for enforceability in jurisdiction',
        'Clarify intellectual property ownership of derivative works',
        'Consider adding force majeure clause',
      ],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: '2',
      documentId: 'doc-2',
      documentName: 'Deposition Transcript - Jane Wilson.pdf',
      summary: 'This is the transcript of Jane Wilson\'s deposition taken on March 15, 2025. As the former CFO of Acme Corporation, Wilson testifies about financial decisions made during 2023-2024. She acknowledges awareness of accounting irregularities in Q3 2024 but denies direct involvement in manipulating financial statements. Wilson states she raised concerns to the CEO twice in writing. She confirms the board was not informed until the external audit began. The testimony includes details about specific transactions that were allegedly misclassified to improve quarterly results.',
      keyPoints: [
        'Wilson was aware of accounting irregularities in Q3 2024',
        'She claims to have raised concerns to CEO twice in writing',
        'Board was not informed until external audit began',
        'Specific transactions were allegedly misclassified',
        'Wilson denies direct involvement in manipulation',
      ],
      entities: [
        { name: 'Jane Wilson', type: 'PERSON', relevance: 'High' },
        { name: 'Acme Corporation', type: 'ORGANIZATION', relevance: 'High' },
        { name: 'March 15, 2025', type: 'DATE', relevance: 'Medium' },
        { name: 'Q3 2024', type: 'DATE', relevance: 'High' },
      ],
      sentiment: {
        overall: 'negative',
        confidence: 0.72,
        keySegments: [
          { text: 'I expressed my concerns but was told to focus on meeting targets', sentiment: 'negative', confidence: 0.85 },
          { text: 'The CEO assured me the practices were within industry standards', sentiment: 'neutral', confidence: 0.65 },
        ]
      },
      legalConcepts: [
        'Fiduciary duty',
        'Securities fraud',
        'Corporate governance',
        'Whistleblower protection',
        'Duty to disclose',
      ],
      suggestedActions: [
        'Request copies of written communications to CEO',
        'Depose CEO about these conversations',
        'Obtain board meeting minutes from relevant period',
      ],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];
  
  const displayedAnalyses = documentAnalyses.length > 0 ? documentAnalyses : mockAnalyses;
  
  useEffect(() => {
    if (selectedAnalysis) {
      const analysis = documentAnalyses.find(a => a.id === selectedAnalysis.id) || 
                      mockAnalyses.find(a => a.id === selectedAnalysis.id);
      if (analysis?.userNotes) {
        setUserNotes(analysis.userNotes);
      } else {
        setUserNotes('');
      }
    }
  }, [selectedAnalysis, documentAnalyses]);
  
  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      id: `doc-${Date.now()}`,
      name: file.name,
      size: file.size,
      type: getFileType(file.type),
    }));
    
    setFiles(prevFiles => [...prevFiles, ...newFiles]);
  }, []);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': [],
      'application/msword': [],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [],
      'text/plain': [],
      'image/jpeg': [],
      'image/png': [],
    },
    multiple: true,
  });
  
  const getFileType = (mimeType) => {
    if (mimeType === 'application/pdf') return 'pdf';
    if (mimeType === 'application/msword' || 
        mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      return 'doc';
    }
    if (mimeType === 'text/plain') return 'txt';
    if (mimeType.startsWith('image/')) return 'image';
    return 'document';
  };
  
  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf':
        return <PictureAsPdfIcon sx={{ fontSize: 40 }} />;
      case 'image':
        return <ImageIcon sx={{ fontSize: 40 }} />;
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
  
  const handleRemoveFile = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };
  
  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };
  
  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };
  
  const handleReset = () => {
    setActiveStep(0);
    setFiles([]);
    setAnalysisProgress(0);
  };
  
  const handleAnalyze = async () => {
    setAnalyzing(true);
    setAnalysisProgress(0);
    
    // Simulate analysis progress
    const timer = setInterval(() => {
      setAnalysisProgress((oldProgress) => {
        const newProgress = Math.min(oldProgress + 5, 100);
        if (newProgress === 100) {
          clearInterval(timer);
        }
        return newProgress;
      });
    }, 300);
    
    try {
      // In a real app, this would send the files to an AI service
      // For now, we'll simulate a successful analysis
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Dispatch action to add analysis to store
      files.forEach(fileData => {
        dispatch(analyzeDocument({
          id: fileData.id,
          name: fileData.name,
          type: fileData.type,
        }));
      });
      
      setActiveStep(2);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setAnalyzing(false);
      clearInterval(timer);
    }
  };
  
  const handleViewAnalysis = (analysis) => {
    setSelectedAnalysis(analysis);
  };
  
  const handleCloseAnalysis = () => {
    setSelectedAnalysis(null);
    setUserNotes('');
  };
  
  const handleSaveNotes = () => {
    if (selectedAnalysis) {
      dispatch(updateDocumentAnalysisNotes({
        id: selectedAnalysis.id,
        notes: userNotes,
      }));
    }
  };
  
  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return theme.palette.success.main;
      case 'negative':
        return theme.palette.error.main;
      default:
        return theme.palette.info.main;
    }
  };
  
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          AI Document Analysis
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Upload legal documents for AI-powered analysis, summarization, and insights.
        </Typography>
      </Box>
      
      {!selectedAnalysis ? (
        <Grid container spacing={3}>
          <Grid item xs={12} md={7}>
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
                New Analysis
              </Typography>
              
              <Stepper activeStep={activeStep} orientation="vertical">
                <Step>
                  <StepLabel>Upload Documents</StepLabel>
                  <StepContent>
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
                        Drag & drop documents here
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        or click to browse files
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Supported formats: PDF, Word, Text, Images
                      </Typography>
                    </Box>
                    
                    {files.length > 0 && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1" gutterBottom>
                          Selected Documents ({files.length})
                        </Typography>
                        <List>
                          {files.map((file, index) => (
                            <ListItem
                              key={index}
                              secondaryAction={
                                <IconButton edge="end" aria-label="delete" onClick={() => handleRemoveFile(index)}>
                                  <DeleteIcon />
                                </IconButton>
                              }
                            >
                              <ListItemIcon>
                                {getFileIcon(file.type)}
                              </ListItemIcon>
                              <ListItemText
                                primary={file.name}
                                secondary={formatFileSize(file.size)}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </Box>
                    )}
                    
                    <Box sx={{ mb: 2 }}>
                      <Button
                        variant="contained"
                        onClick={handleNext}
                        disabled={files.length === 0}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        Continue
                      </Button>
                    </Box>
                  </StepContent>
                </Step>
                
                <Step>
                  <StepLabel>Analyze Documents</StepLabel>
                  <StepContent>
                    <Typography variant="body1" paragraph>
                      Our AI will analyze the uploaded documents to:
                    </Typography>
                    <List dense>
                      <ListItem>
                        <ListItemIcon>
                          <SummarizeIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary="Generate comprehensive summaries" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <PersonIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary="Identify key entities and relationships" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <GavelIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary="Extract legal concepts and clauses" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <LightbulbIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary="Provide strategic insights and recommendations" />
                      </ListItem>
                    </List>
                    
                    <Box sx={{ mb: 2 }}>
                      <Button
                        variant="contained"
                        onClick={handleAnalyze}
                        disabled={analyzing}
                        startIcon={analyzing ? <CircularProgress size={20} /> : <PsychologyIcon />}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        {analyzing ? `Analyzing (${analysisProgress}%)` : 'Start Analysis'}
                      </Button>
                      <Button
                        onClick={handleBack}
                        disabled={analyzing}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        Back
                      </Button>
                    </Box>
                  </StepContent>
                </Step>
                
                <Step>
                  <StepLabel>Results</StepLabel>
                  <StepContent>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body1" paragraph>
                        Analysis complete! Your documents have been processed successfully.
                      </Typography>
                      <Alert severity="success" sx={{ mb: 2 }}>
                        {files.length} document{files.length !== 1 ? 's' : ''} analyzed
                      </Alert>
                      <Button
                        variant="contained"
                        onClick={handleReset}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        Analyze More Documents
                      </Button>
                    </Box>
                  </StepContent>
                </Step>
              </Stepper>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Typography variant="h6" gutterBottom>
                Previous Analyses
              </Typography>
              
              {displayedAnalyses.length > 0 ? (
                <List>
                  {displayedAnalyses.map((analysis) => (
                    <React.Fragment key={analysis.id}>
                      <ListItem
                        alignItems="flex-start"
                        sx={{ px: 0 }}
                        secondaryAction={
                          <Button
                            variant="outlined"
                            size="small"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => handleViewAnalysis(analysis)}
                          >
                            View
                          </Button>
                        }
                      >
                        <ListItemIcon>
                          <DescriptionIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={analysis.documentName}
                          secondary={
                            <React.Fragment>
                              <Typography variant="body2" color="text.secondary">
                                Analyzed on {formatDate(analysis.createdAt)}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: '80%' }}>
                                {analysis.summary.substring(0, 60)}...
                              </Typography>
                            </React.Fragment>
                          }
                        />
                      </ListItem>
                      <Divider component="li" />
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No previous analyses found.
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      ) : (
        <Box>
          <Button
            startIcon={<ArrowForwardIcon sx={{ transform: 'rotate(180deg)' }} />}
            onClick={handleCloseAnalysis}
            sx={{ mb: 3 }}
          >
            Back to All Analyses
          </Button>
          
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
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6">
                    Document Summary
                  </Typography>
                  <Tooltip title={copied ? "Copied!" : "Copy to clipboard"}>
                    <IconButton onClick={() => handleCopyToClipboard(selectedAnalysis.summary)}>
                      <ContentCopyIcon />
                    </IconButton>
                  </Tooltip>
                </Box>
                
                <Card
                  elevation={0}
                  sx={{
                    bgcolor: theme.palette.grey[50],
                    p: 2,
                    mb: 3,
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="body1">
                    {selectedAnalysis.summary}
                  </Typography>
                </Card>
                
                <Typography variant="h6" gutterBottom>
                  Key Points
                </Typography>
                
                <List>
                  {selectedAnalysis.keyPoints.map((point, index) => (
                    <ListItem key={index} sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={point} />
                    </ListItem>
                  ))}
                </List>
                
                <Divider sx={{ my: 3 }} />
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>
                      Entities
                    </Typography>
                    <List dense>
                      {selectedAnalysis.entities.map((entity, index) => (
                        <ListItem key={index} sx={{ py: 0.5 }}>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Typography variant="body2" sx={{ fontWeight: 'medium', mr: 1 }}>
                                  {entity.name}
                                </Typography>
                                <Chip
                                  label={entity.type}
                                  size="small"
                                  sx={{ fontSize: '0.7rem', mr: 1 }}
                                />
                                <Chip
                                  label={entity.relevance}
                                  size="small"
                                  color={entity.relevance === 'High' ? 'error' : 'primary'}
                                  variant="outlined"
                                  sx={{ fontSize: '0.7rem' }}
                                />
                              </Box>
                            }
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>
                      Legal Concepts
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedAnalysis.legalConcepts.map((concept, index) => (
                        <Chip
                          key={index}
                          label={concept}
                          icon={<GavelIcon />}
                        />
                      ))}
                    </Box>
                  </Grid>
                </Grid>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Sentiment Analysis
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body1" sx={{ mr: 1 }}>
                      Overall Sentiment:
                    </Typography>
                    <Chip
                      label={selectedAnalysis.sentiment.overall.charAt(0).toUpperCase() + selectedAnalysis.sentiment.overall.slice(1)}
                      size="small"
                      sx={{
                        bgcolor: getSentimentColor(selectedAnalysis.sentiment.overall) + '20',
                        color: getSentimentColor(selectedAnalysis.sentiment.overall),
                        fontWeight: 'medium',
                      }}
                    />
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      (Confidence: {Math.round(selectedAnalysis.sentiment.confidence * 100)}%)
                    </Typography>
                  </Box>
                  
                  <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                    Key Sentiment Segments:
                  </Typography>
                  
                  {selectedAnalysis.sentiment.keySegments.map((segment, index) => (
                    <Card
                      key={index}
                      elevation={0}
                      sx={{
                        bgcolor: getSentimentColor(segment.sentiment) + '10',
                        p: 2,
                        mb: 2,
                        borderRadius: 2,
                        borderLeft: `4px solid ${getSentimentColor(segment.sentiment)}`,
                      }}
                    >
                      <Box sx={{ display: 'flex' }}>
                        <FormatQuoteIcon sx={{ mr: 1, color: getSentimentColor(segment.sentiment) }} />
                        <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                          "{segment.text}"
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                        <Chip
                          label={segment.sentiment.charAt(0).toUpperCase() + segment.sentiment.slice(1)}
                          size="small"
                          sx={{
                            bgcolor: getSentimentColor(segment.sentiment) + '20',
                            color: getSentimentColor(segment.sentiment),
                            fontWeight: 'medium',
                            fontSize: '0.7rem',
                          }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                          Confidence: {Math.round(segment.confidence * 100)}%
                        </Typography>
                      </Box>
                    </Card>
                  ))}
                </Box>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Suggested Actions
                </Typography>
                
                <List>
                  {selectedAnalysis.suggestedActions.map((action, index) => (
                    <ListItem key={index} sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <LightbulbIcon color="warning" />
                      </ListItemIcon>
                      <ListItemText primary={action} />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.divider}`,
                  mb: 3,
                  position: 'sticky',
                  top: 24,
                }}
              >
                <Typography variant="h6" gutterBottom>
                  Document Information
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Name
                  </Typography>
                  <Typography variant="body1">
                    {selectedAnalysis.documentName}
                  </Typography>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Analysis Date
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(selectedAnalysis.createdAt)}
                  </Typography>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Typography variant="h6" gutterBottom>
                  Your Notes
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={8}
                  placeholder="Add your notes about this analysis..."
                  value={userNotes}
                  onChange={(e) => setUserNotes(e.target.value)}
                  sx={{ mb: 2 }}
                />
                <Button
                  variant="contained"
                  startIcon={<SaveIcon />}
                  onClick={handleSaveNotes}
                  fullWidth
                >
                  Save Notes
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      )}
    </Box>
  );
};

// Add missing alpha function
const alpha = (color, value) => {
  return color + Math.round(value * 255).toString(16).padStart(2, '0');
};

export default DocumentAnalysis;