import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Divider,
  Chip,
  Button,
  TextField,
  CircularProgress,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  IconButton,
  Tooltip,
  Alert,
  useTheme,
} from '@mui/material';
import {
  Psychology as PsychologyIcon,
  Summarize as SummarizeIcon,
  Person as PersonIcon,
  Lightbulb as LightbulbIcon,
  BarChart as BarChartIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Warning as WarningIcon,
  ArrowBack as ArrowBackIcon,
  Save as SaveIcon,
  Download as DownloadIcon,
  ContentCopy as ContentCopyIcon,
  Description as DescriptionIcon,
  Image as ImageIcon,
  VideoFile as VideoFileIcon,
  AudioFile as AudioFileIcon,
  PictureAsPdf as PictureAsPdfIcon,
  InsertDriveFile as InsertDriveFileIcon,
} from '@mui/icons-material';
import {
  selectEvidenceById,
  selectEvidenceAnalysis,
  analyzeEvidence,
  updateDocumentAnalysisNotes,
} from '../../store/slices/evidenceSlice';
import { selectAllCases } from '../../store/slices/casesSlice';

const EvidenceAnalysis = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  
  const evidence = useSelector((state) => selectEvidenceById(state, id));
  const analysis = useSelector((state) => selectEvidenceAnalysis(state, id));
  const cases = useSelector(selectAllCases);
  
  const [tabValue, setTabValue] = useState(0);
  const [userNotes, setUserNotes] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Mock evidence data if none exists in the store
  const mockEvidence = {
    id,
    name: 'Witness Statement - John Smith',
    type: 'document',
    description: 'Sworn statement from key witness John Smith describing the events of January 15, 2025.',
    fileUrl: '/mock-files/statement.pdf',
    thumbnailUrl: '',
    uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    caseId: '1',
    tags: ['document', 'testimony', 'important'],
  };
  
  // Mock analysis data if none exists in the store
  const mockAnalysis = {
    summary: 'This witness statement provides a first-hand account of the events that occurred on January 15, 2025. John Smith, who was present at the scene, describes seeing the defendant enter the building at approximately 3:15 PM, carrying what appeared to be a briefcase. According to Smith, the defendant appeared agitated and was speaking loudly on a mobile phone. Smith further testifies that he overheard the defendant mention "getting what was owed" to him. The statement includes details about the defendant\'s appearance, behavior, and the approximate duration of his stay in the building (estimated at 45 minutes).',
    keyPoints: [
      'Witness observed defendant entering the building at 3:15 PM on January 15, 2025',
      'Defendant was carrying a briefcase and appeared agitated',
      'Witness overheard defendant mention "getting what was owed"',
      'Defendant remained in the building for approximately 45 minutes',
      'Witness provided detailed description of defendant\'s appearance and behavior'
    ],
    entities: [
      { name: 'John Smith', type: 'PERSON', relevance: 'High' },
      { name: 'January 15, 2025', type: 'DATE', relevance: 'High' },
      { name: '3:15 PM', type: 'TIME', relevance: 'High' },
      { name: 'briefcase', type: 'OBJECT', relevance: 'Medium' },
      { name: 'building', type: 'LOCATION', relevance: 'Medium' },
      { name: '45 minutes', type: 'DURATION', relevance: 'Medium' },
    ],
    sentiment: {
      overall: 'neutral',
      confidence: 0.78,
      keySegments: [
        { text: 'The defendant appeared agitated and was speaking loudly', sentiment: 'negative', confidence: 0.85 },
        { text: 'Getting what was owed', sentiment: 'negative', confidence: 0.72 },
      ]
    },
    legalRelevance: {
      score: 8.5,
      factors: [
        'Establishes defendant\'s presence at the scene',
        'Provides timeline information critical to the case',
        'Documents defendant\'s state of mind through observed behavior',
        'Contains potential motive evidence ("getting what was owed")',
      ]
    },
    credibilityAssessment: {
      score: 7.2,
      strengths: [
        'Witness was physically present at the scene',
        'Statement includes specific details that can be corroborated',
        'Timeline aligns with other evidence in the case',
      ],
      weaknesses: [
        'Some inconsistencies in the description of the briefcase',
        'Witness was approximately 20 feet away when overhearing conversation',
        'Statement was given 3 days after the incident',
      ]
    },
    suggestedQuestions: [
      'Could you describe the briefcase in more detail?',
      'How certain are you about the time the defendant entered the building?',
      'Were there any other witnesses present who might have seen the defendant?',
      'Could you hear both sides of the phone conversation?',
      'Did you notice how the defendant left the building?',
    ],
    relatedEvidence: [
      'Security Camera Footage (ID: 5)',
      'Building Access Logs (ID: 12)',
      'Phone Records (ID: 8)',
    ],
    analyzedAt: new Date().toISOString(),
  };
  
  const displayedEvidence = evidence || mockEvidence;
  const displayedAnalysis = analysis || mockAnalysis;
  
  useEffect(() => {
    if (analysis?.userNotes) {
      setUserNotes(analysis.userNotes);
    }
  }, [analysis]);
  
  useEffect(() => {
    // If no analysis exists, trigger analysis
    if (!analysis && !isAnalyzing) {
      handleRunAnalysis();
    }
  }, [analysis, isAnalyzing]);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate analysis delay
    setTimeout(() => {
      dispatch(analyzeEvidence(id));
      setIsAnalyzing(false);
    }, 3000);
  };
  
  const handleSaveNotes = () => {
    dispatch(updateDocumentAnalysisNotes({
      id,
      notes: userNotes,
    }));
  };
  
  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
  
  const getRelevanceColor = (relevance) => {
    switch (relevance) {
      case 'High':
        return theme.palette.error.main;
      case 'Medium':
        return theme.palette.warning.main;
      default:
        return theme.palette.info.main;
    }
  };
  
  const getEntityTypeIcon = (type) => {
    switch (type) {
      case 'PERSON':
        return <PersonIcon />;
      case 'DATE':
      case 'TIME':
      case 'DURATION':
        return <AccessTimeIcon />;
      case 'LOCATION':
        return <LocationOnIcon />;
      default:
        return <LabelIcon />;
    }
  };
  
  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', alignItems: 'center' }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/evidence')}
          sx={{ mr: 2 }}
        >
          Back to Evidence
        </Button>
        <Typography variant="h4" component="h1">
          AI Evidence Analysis
        </Typography>
      </Box>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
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
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              {displayedEvidence.thumbnailUrl ? (
                <Box
                  component="img"
                  src={displayedEvidence.thumbnailUrl}
                  alt={displayedEvidence.name}
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: 1,
                    mr: 2,
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: theme.palette.grey[100],
                    color: theme.palette.text.secondary,
                    borderRadius: 1,
                    mr: 2,
                  }}
                >
                  {getEvidenceIcon(displayedEvidence.type)}
                </Box>
              )}
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                  {displayedEvidence.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {displayedEvidence.type.charAt(0).toUpperCase() + displayedEvidence.type.slice(1)}
                </Typography>
              </Box>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Description
            </Typography>
            <Typography variant="body2" paragraph>
              {displayedEvidence.description}
            </Typography>
            
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Case
            </Typography>
            <Typography variant="body2" paragraph>
              {getCaseName(displayedEvidence.caseId)}
            </Typography>
            
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Added On
            </Typography>
            <Typography variant="body2" paragraph>
              {formatDate(displayedEvidence.uploadedAt)}
            </Typography>
            
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Tags
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {displayedEvidence.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                />
              ))}
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Button
              variant="outlined"
              fullWidth
              startIcon={<DownloadIcon />}
              sx={{ mb: 2 }}
            >
              Download Original
            </Button>
            
            <Button
              variant="outlined"
              fullWidth
              color="secondary"
              startIcon={<PsychologyIcon />}
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing...' : 'Re-analyze Evidence'}
            </Button>
          </Paper>
          
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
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
        
        <Grid item xs={12} md={8}>
          {isAnalyzing ? (
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: 400,
              }}
            >
              <CircularProgress size={60} sx={{ mb: 3 }} />
              <Typography variant="h6" gutterBottom>
                Analyzing Evidence
              </Typography>
              <Typography variant="body1" color="text.secondary" align="center" sx={{ maxWidth: 400 }}>
                Our AI is analyzing the evidence to extract key information, identify entities, assess relevance, and provide insights.
              </Typography>
            </Paper>
          ) : (
            <Paper
              elevation={0}
              sx={{
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
                overflow: 'hidden',
              }}
            >
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs
                  value={tabValue}
                  onChange={handleTabChange}
                  variant="scrollable"
                  scrollButtons="auto"
                >
                  <Tab 
                    icon={<SummarizeIcon />} 
                    iconPosition="start" 
                    label="Summary" 
                  />
                  <Tab 
                    icon={<PersonIcon />} 
                    iconPosition="start" 
                    label="Entities" 
                  />
                  <Tab 
                    icon={<BarChartIcon />} 
                    iconPosition="start" 
                    label="Relevance" 
                  />
                  <Tab 
                    icon={<LightbulbIcon />} 
                    iconPosition="start" 
                    label="Insights" 
                  />
                </Tabs>
              </Box>
              
              {/* Summary Tab */}
              {tabValue === 0 && (
                <Box sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">
                      Summary & Key Points
                    </Typography>
                    <Tooltip title={copied ? "Copied!" : "Copy to clipboard"}>
                      <IconButton onClick={() => handleCopyToClipboard(displayedAnalysis.summary)}>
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
                      {displayedAnalysis.summary}
                    </Typography>
                  </Card>
                  
                  <Typography variant="h6" gutterBottom>
                    Key Points
                  </Typography>
                  
                  <List>
                    {displayedAnalysis.keyPoints.map((point, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={point} />
                      </ListItem>
                    ))}
                  </List>
                  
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
                        label={displayedAnalysis.sentiment.overall.charAt(0).toUpperCase() + displayedAnalysis.sentiment.overall.slice(1)}
                        size="small"
                        sx={{
                          bgcolor: getSentimentColor(displayedAnalysis.sentiment.overall) + '20',
                          color: getSentimentColor(displayedAnalysis.sentiment.overall),
                          fontWeight: 'medium',
                        }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        (Confidence: {Math.round(displayedAnalysis.sentiment.confidence * 100)}%)
                      </Typography>
                    </Box>
                    
                    <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                      Key Sentiment Segments:
                    </Typography>
                    
                    {displayedAnalysis.sentiment.keySegments.map((segment, index) => (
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
                        <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                          "{segment.text}"
                        </Typography>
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
                </Box>
              )}
              
              {/* Entities Tab */}
              {tabValue === 1 && (
                <Box sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Identified Entities
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" paragraph>
                    The AI has identified the following entities in the evidence:
                  </Typography>
                  
                  <Grid container spacing={2}>
                    {displayedAnalysis.entities.map((entity, index) => (
                      <Grid item xs={12} sm={6} md={4} key={index}>
                        <Card
                          elevation={0}
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            border: `1px solid ${theme.palette.divider}`,
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Avatar
                              sx={{
                                bgcolor: theme.palette.primary.light,
                                width: 32,
                                height: 32,
                                mr: 1,
                              }}
                            >
                              {getEntityTypeIcon(entity.type)}
                            </Avatar>
                            <Typography variant="subtitle1" sx={{ fontWeight: 'medium' }}>
                              {entity.name}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Chip
                              label={entity.type}
                              size="small"
                              sx={{ fontSize: '0.7rem' }}
                            />
                            <Chip
                              label={entity.relevance}
                              size="small"
                              sx={{
                                bgcolor: getRelevanceColor(entity.relevance) + '20',
                                color: getRelevanceColor(entity.relevance),
                                fontWeight: 'medium',
                                fontSize: '0.7rem',
                              }}
                            />
                          </Box>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              )}
              
              {/* Relevance Tab */}
              {tabValue === 2 && (
                <Box sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6">
                      Legal Relevance Assessment
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', color: theme.palette.primary.main }}>
                        {displayedAnalysis.legalRelevance.score}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        / 10
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Typography variant="subtitle1" gutterBottom>
                    Relevance Factors
                  </Typography>
                  
                  <List>
                    {displayedAnalysis.legalRelevance.factors.map((factor, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckIcon color="success" />
                        </ListItemIcon>
                        <ListItemText primary={factor} />
                      </ListItem>
                    ))}
                  </List>
                  
                  <Divider sx={{ my: 3 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h6">
                      Credibility Assessment
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="h4" sx={{ fontWeight: 'bold', color: theme.palette.primary.main }}>
                        {displayedAnalysis.credibilityAssessment.score}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        / 10
                      </Typography>
                    </Box>
                  </Box>
                  
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="subtitle1" gutterBottom>
                        Strengths
                      </Typography>
                      <List>
                        {displayedAnalysis.credibilityAssessment.strengths.map((strength, index) => (
                          <ListItem key={index} sx={{ py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckIcon color="success" />
                            </ListItemIcon>
                            <ListItemText primary={strength} />
                          </ListItem>
                        ))}
                      </List>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="subtitle1" gutterBottom>
                        Weaknesses
                      </Typography>
                      <List>
                        {displayedAnalysis.credibilityAssessment.weaknesses.map((weakness, index) => (
                          <ListItem key={index} sx={{ py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <WarningIcon color="warning" />
                            </ListItemIcon>
                            <ListItemText primary={weakness} />
                          </ListItem>
                        ))}
                      </List>
                    </Grid>
                  </Grid>
                  
                  <Divider sx={{ my: 3 }} />
                  
                  <Typography variant="h6" gutterBottom>
                    Related Evidence
                  </Typography>
                  
                  <List>
                    {displayedAnalysis.relatedEvidence.map((item, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <InsertDriveFileIcon color="info" />
                        </ListItemIcon>
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}
              
              {/* Insights Tab */}
              {tabValue === 3 && (
                <Box sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Suggested Follow-up Questions
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" paragraph>
                    Based on the analysis, consider asking these follow-up questions:
                  </Typography>
                  
                  <List>
                    {displayedAnalysis.suggestedQuestions.map((question, index) => (
                      <ListItem key={index} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <LightbulbIcon color="warning" />
                        </ListItemIcon>
                        <ListItemText primary={question} />
                      </ListItem>
                    ))}
                  </List>
                  
                  <Alert severity="info" sx={{ mt: 3 }}>
                    <Typography variant="subtitle2">
                      AI Assistant Insight
                    </Typography>
                    <Typography variant="body2">
                      This evidence provides strong support for establishing the defendant's presence at the scene and potential state of mind. Consider using this testimony in conjunction with the security camera footage to create a comprehensive timeline of events.
                    </Typography>
                  </Alert>
                  
                  <Box sx={{ mt: 3, p: 2, bgcolor: theme.palette.grey[50], borderRadius: 2 }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Analysis Timestamp
                    </Typography>
                    <Typography variant="body2">
                      This analysis was generated on {formatDate(displayedAnalysis.analyzedAt)}
                    </Typography>
                  </Box>
                </Box>
              )}
            </Paper>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

// Add missing icons
import { AccessTime as AccessTimeIcon, LocationOn as LocationOnIcon, Label as LabelIcon } from '@mui/icons-material';

export default EvidenceAnalysis;