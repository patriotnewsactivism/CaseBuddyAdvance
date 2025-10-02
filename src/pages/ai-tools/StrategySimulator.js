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
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Alert,
  IconButton,
  Tooltip,
  useTheme,
} from '@mui/material';
import {
  Psychology as PsychologyIcon,
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Gavel as GavelIcon,
  ArrowForward as ArrowForwardIcon,
  Save as SaveIcon,
  ContentCopy as ContentCopyIcon,
  Lightbulb as LightbulbIcon,
  Shield as ShieldIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  Bolt as BoltIcon,
  Balance as BalanceIcon,
} from '@mui/icons-material';
import {
  generateStrategy,
  selectCaseStrategies,
  updateCaseStrategyNotes,
} from '../../store/slices/aiToolsSlice';
import { selectAllCases } from '../../store/slices/casesSlice';

const StrategySimulator = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const caseStrategies = useSelector(selectCaseStrategies);
  const cases = useSelector(selectAllCases);
  
  const [selectedCaseId, setSelectedCaseId] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [selectedStrategy, setSelectedStrategy] = useState(null);
  const [userNotes, setUserNotes] = useState('');
  const [copied, setCopied] = useState(false);
  
  // Mock cases if none exist in the store
  const mockCases = [
    { id: '1', name: 'Smith v. Johnson' },
    { id: '2', name: 'Estate of Williams' },
    { id: '3', name: 'Davis LLC v. Miller Corp' },
  ];
  
  const displayedCases = cases.length > 0 ? cases : mockCases;
  
  // Mock strategies if none exist in the store
  const mockStrategies = [
    {
      id: '1',
      caseId: '1',
      caseName: 'Smith v. Johnson',
      overview: 'This strategy focuses on establishing negligence through documentary evidence and expert testimony. The approach leverages the defendant\'s failure to follow industry standards and the clear causal link between this failure and the plaintiff\'s damages. We recommend emphasizing the timeline of events, using visual aids to simplify complex technical concepts for the jury, and preparing for aggressive cross-examination of the defendant\'s expert witnesses.',
      strengthsAndWeaknesses: {
        strengths: [
          'Strong documentary evidence showing deviation from industry standards',
          'Credible expert witness with relevant credentials',
          'Clear timeline establishing causation',
          'Sympathetic plaintiff with well-documented damages',
          'Precedent cases in this jurisdiction supporting our legal theory'
        ],
        weaknesses: [
          'Potential contributory negligence argument from defense',
          'One key witness has some inconsistencies in prior statements',
          'Technical complexity may confuse jury if not presented clearly',
          'Opposing counsel has significant experience with similar cases'
        ]
      },
      recommendedApproach: [
        'Focus on establishing the timeline through documentary evidence',
        'Emphasize expert testimony on industry standards and causation',
        'Develop visual aids to simplify technical concepts for the jury',
        'Prepare thorough cross-examination of defense experts focusing on methodology',
        'Address potential contributory negligence early in our case presentation',
        'Consider mediation before trial given strength of evidence and potential for favorable settlement'
      ],
      keyArgumentsToMake: [
        {
          title: 'Duty of Care Establishment',
          details: 'Demonstrate that the defendant had a clear duty of care based on industry standards, contractual obligations, and reasonable person standard.',
          supportingEvidence: ['Industry standard documentation', 'Contract sections 3.2 and 5.1', 'Expert testimony from Dr. Roberts']
        },
        {
          title: 'Breach of Duty',
          details: 'Show that the defendant breached their duty by failing to implement required safety measures and ignoring warning signs.',
          supportingEvidence: ['Internal emails dated March 15-20', 'Inspection reports', 'Witness testimony from former employee']
        },
        {
          title: 'Causation',
          details: 'Connect the breach directly to damages through timeline evidence and expert analysis of the causal mechanism.',
          supportingEvidence: ['Timeline documentation', 'Expert analysis report', 'Medical records showing progression']
        },
        {
          title: 'Damages Quantification',
          details: 'Present comprehensive damages calculation including economic losses, medical expenses, and non-economic damages.',
          supportingEvidence: ['Economic expert report', 'Medical expense documentation', 'Comparable case outcomes']
        }
      ],
      anticipatedCounterarguments: [
        {
          argument: 'Plaintiff contributed to their own injury through negligent actions',
          response: 'Evidence shows plaintiff followed all required protocols; defendant\'s safety documentation was incomplete and misleading'
        },
        {
          argument: 'Industry standards cited are not applicable to this specific situation',
          response: 'Expert testimony will establish that these standards are universally applied in similar contexts regardless of specific circumstances'
        },
        {
          argument: 'Alternative causes could have produced the same damages',
          response: 'Medical evidence and timeline establish direct causation; no evidence supports alternative causes'
        },
        {
          argument: 'Damages are exaggerated and not supported by evidence',
          response: 'Detailed documentation from multiple medical providers and economic analysis support all claimed damages'
        }
      ],
      evidencePrioritization: [
        { evidenceId: '1', importance: 'Critical', usage: 'Establish timeline and duty' },
        { evidenceId: '5', importance: 'High', usage: 'Demonstrate breach of duty' },
        { evidenceId: '3', importance: 'Medium', usage: 'Support damages calculation' },
        { evidenceId: '7', importance: 'High', usage: 'Expert testimony on causation' },
        { evidenceId: '2', importance: 'Medium', usage: 'Rebut contributory negligence' }
      ],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '2',
      caseId: '3',
      caseName: 'Davis LLC v. Miller Corp',
      overview: 'This strategy focuses on contract interpretation and business custom in the industry. The approach emphasizes the clear language in the agreement, course of dealing between the parties, and industry practices that support our interpretation. We recommend focusing on the documentary evidence, particularly the communications surrounding contract formation, and leveraging expert testimony on industry standards.',
      strengthsAndWeaknesses: {
        strengths: [
          'Clear contract language supporting our interpretation',
          'Consistent course of dealing between parties over 5 years',
          'Strong documentary evidence of contract negotiations',
          'Industry expert with excellent credentials',
          'Opposing party\'s internal documents contradict their current position'
        ],
        weaknesses: [
          'One ambiguous clause that could support alternative interpretation',
          'Limited case law on this specific type of agreement in our jurisdiction',
          'Key negotiator no longer with client company',
          'Some performance issues on our client\'s part, though not material'
        ]
      },
      recommendedApproach: [
        'Focus on the plain language interpretation of the contract',
        'Establish course of dealing through historical documentation',
        'Present industry expert testimony on standard practices',
        'Address and neutralize the ambiguous clause early',
        'Prepare strong cross-examination of opposing expert',
        'Consider early motion for summary judgment on key contract interpretation issues'
      ],
      keyArgumentsToMake: [
        {
          title: 'Plain Language Interpretation',
          details: 'The contract language in sections 4.2, 7.1, and 9.3 clearly supports our interpretation when read together.',
          supportingEvidence: ['Contract sections 4.2, 7.1, 9.3', 'Legal precedent in Smith v. Jones', 'Expert analysis']
        },
        {
          title: 'Course of Dealing',
          details: 'The parties\' conduct over 5 years demonstrates mutual understanding consistent with our interpretation.',
          supportingEvidence: ['Invoice history', 'Email communications', 'Meeting minutes from quarterly reviews']
        },
        {
          title: 'Industry Standards',
          details: 'Standard practices in this industry align with our interpretation of the contractual obligations.',
          supportingEvidence: ['Expert testimony', 'Industry association guidelines', 'Similar contracts from industry']
        },
        {
          title: 'Material Compliance',
          details: 'Our client substantially performed all material obligations under the agreement.',
          supportingEvidence: ['Performance documentation', 'Acceptance communications', 'Payment history']
        }
      ],
      anticipatedCounterarguments: [
        {
          argument: 'Ambiguous clause in section 5.4 supports defendant\'s interpretation',
          response: 'When read in context with sections 5.1-5.3 and the contract as a whole, the meaning becomes clear and supports our position'
        },
        {
          argument: 'Client failed to meet performance standards in Q3 2024',
          response: 'Any performance issues were minor, promptly addressed, and did not constitute material breach; defendant continued to accept performance'
        },
        {
          argument: 'Industry standards have evolved since contract formation',
          response: 'The relevant standards are those in place at the time of contract formation; evidence shows these align with our interpretation'
        },
        {
          argument: 'Emails from former employee contradict current position',
          response: 'The cited emails, when read in full context, actually support our interpretation; employee lacked authority to modify terms'
        }
      ],
      evidencePrioritization: [
        { evidenceId: '12', importance: 'Critical', usage: 'Contract language and interpretation' },
        { evidenceId: '8', importance: 'High', usage: 'Course of dealing documentation' },
        { evidenceId: '15', importance: 'High', usage: 'Expert testimony on industry standards' },
        { evidenceId: '4', importance: 'Medium', usage: 'Performance documentation' },
        { evidenceId: '9', importance: 'Critical', usage: 'Negotiation communications' }
      ],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];
  
  const displayedStrategies = caseStrategies.length > 0 ? caseStrategies : mockStrategies;
  
  useEffect(() => {
    if (selectedStrategy) {
      const strategy = caseStrategies.find(s => s.id === selectedStrategy.id) || 
                      mockStrategies.find(s => s.id === selectedStrategy.id);
      if (strategy?.userNotes) {
        setUserNotes(strategy.userNotes);
      } else {
        setUserNotes('');
      }
    }
  }, [selectedStrategy, caseStrategies]);
  
  const handleCaseChange = (event) => {
    setSelectedCaseId(event.target.value);
  };
  
  const handleGenerateStrategy = async () => {
    if (!selectedCaseId) return;
    
    setGenerating(true);
    setGenerationProgress(0);
    
    // Simulate generation progress
    const timer = setInterval(() => {
      setGenerationProgress((oldProgress) => {
        const newProgress = Math.min(oldProgress + 5, 100);
        if (newProgress === 100) {
          clearInterval(timer);
        }
        return newProgress;
      });
    }, 300);
    
    try {
      // In a real app, this would call an AI service
      // For now, we'll simulate a successful generation
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Dispatch action to generate strategy
      dispatch(generateStrategy(selectedCaseId));
      
      // Find the newly generated strategy
      setTimeout(() => {
        const newStrategy = caseStrategies.find(s => s.caseId === selectedCaseId);
        if (newStrategy) {
          setSelectedStrategy(newStrategy);
        } else {
          // If using mock data, find the mock strategy for this case
          const mockStrategy = mockStrategies.find(s => s.caseId === selectedCaseId);
          if (mockStrategy) {
            setSelectedStrategy(mockStrategy);
          }
        }
        setGenerating(false);
      }, 500);
    } catch (error) {
      console.error('Strategy generation failed:', error);
      setGenerating(false);
    }
  };
  
  const handleViewStrategy = (strategy) => {
    setSelectedStrategy(strategy);
  };
  
  const handleCloseStrategy = () => {
    setSelectedStrategy(null);
    setUserNotes('');
  };
  
  const handleSaveNotes = () => {
    if (selectedStrategy) {
      dispatch(updateCaseStrategyNotes({
        id: selectedStrategy.id,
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
  
  const getImportanceColor = (importance) => {
    switch (importance) {
      case 'Critical':
        return theme.palette.error.main;
      case 'High':
        return theme.palette.warning.main;
      case 'Medium':
        return theme.palette.info.main;
      default:
        return theme.palette.success.main;
    }
  };
  
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Case Strategy Simulator
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Generate comprehensive legal strategies tailored to your specific case.
        </Typography>
      </Box>
      
      {!selectedStrategy ? (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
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
                Generate New Strategy
              </Typography>
              
              <Typography variant="body1" paragraph>
                Our AI will analyze your case details, evidence, and legal context to generate a comprehensive strategy.
              </Typography>
              
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel id="case-select-label">Select Case</InputLabel>
                <Select
                  labelId="case-select-label"
                  id="case-select"
                  value={selectedCaseId}
                  label="Select Case"
                  onChange={handleCaseChange}
                >
                  {displayedCases.map((caseItem) => (
                    <MenuItem key={caseItem.id} value={caseItem.id}>
                      {caseItem.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              
              <Alert severity="info" sx={{ mb: 3 }}>
                <Typography variant="body2">
                  The strategy generator will analyze all available case information including:
                </Typography>
                <List dense disablePadding sx={{ mt: 1 }}>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Case documents and evidence" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Witness statements and depositions" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Relevant legal precedents" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Opposing party's known arguments" />
                  </ListItem>
                </List>
              </Alert>
              
              {generating ? (
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <CircularProgress variant="determinate" value={generationProgress} size={60} sx={{ mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    Generating Strategy
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Analyzing case details, evidence, and legal precedents...
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {generationProgress}% complete
                  </Typography>
                </Box>
              ) : (
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  startIcon={<PsychologyIcon />}
                  onClick={handleGenerateStrategy}
                  disabled={!selectedCaseId}
                >
                  Generate Strategy
                </Button>
              )}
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
                Strategy Generator Features
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 2,
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <ShieldIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6" component="div">
                          Strengths & Weaknesses
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Comprehensive analysis of your case's strengths and potential vulnerabilities.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 2,
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <GavelIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6" component="div">
                          Key Arguments
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Structured arguments with supporting evidence and legal precedents.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 2,
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <VisibilityOffIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6" component="div">
                          Counter-Arguments
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Anticipation of opposing counsel's arguments with prepared responses.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Card
                    elevation={0}
                    sx={{
                      height: '100%',
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 2,
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <BoltIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6" component="div">
                          Evidence Prioritization
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Strategic ranking of evidence by importance and optimal usage.
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Typography variant="h6" gutterBottom>
                Previous Strategies
              </Typography>
              
              {displayedStrategies.length > 0 ? (
                <List>
                  {displayedStrategies.map((strategy) => (
                    <React.Fragment key={strategy.id}>
                      <ListItem
                        alignItems="flex-start"
                        sx={{ px: 0 }}
                        secondaryAction={
                          <Button
                            variant="outlined"
                            size="small"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => handleViewStrategy(strategy)}
                          >
                            View
                          </Button>
                        }
                      >
                        <ListItemIcon>
                          <BalanceIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={strategy.caseName}
                          secondary={
                            <React.Fragment>
                              <Typography variant="body2" color="text.secondary">
                                Generated on {formatDate(strategy.createdAt)}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: '80%' }}>
                                {strategy.overview.substring(0, 60)}...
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
                  No previous strategies found.
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      ) : (
        <Box>
          <Button
            startIcon={<ArrowForwardIcon sx={{ transform: 'rotate(180deg)' }} />}
            onClick={handleCloseStrategy}
            sx={{ mb: 3 }}
          >
            Back to All Strategies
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
                  <Typography variant="h5">
                    Strategy for {selectedStrategy.caseName}
                  </Typography>
                  <Chip
                    label={`Generated ${formatDate(selectedStrategy.createdAt)}`}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                </Box>
                
                <Typography variant="h6" gutterBottom>
                  Strategy Overview
                </Typography>
                
                <Card
                  elevation={0}
                  sx={{
                    bgcolor: theme.palette.grey[50],
                    p: 2,
                    mb: 3,
                    borderRadius: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Typography variant="body1">
                      {selectedStrategy.overview}
                    </Typography>
                    <Tooltip title={copied ? "Copied!" : "Copy to clipboard"}>
                      <IconButton onClick={() => handleCopyToClipboard(selectedStrategy.overview)}>
                        <ContentCopyIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Card>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Case Strengths & Weaknesses
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Card
                      elevation={0}
                      sx={{
                        bgcolor: alpha(theme.palette.success.main, 0.05),
                        p: 2,
                        mb: 2,
                        borderRadius: 2,
                        border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`,
                      }}
                    >
                      <Typography variant="subtitle1" gutterBottom sx={{ color: theme.palette.success.dark }}>
                        Strengths
                      </Typography>
                      <List dense>
                        {selectedStrategy.strengthsAndWeaknesses.strengths.map((strength, index) => (
                          <ListItem key={index} sx={{ py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckCircleIcon color="success" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={strength} />
                          </ListItem>
                        ))}
                      </List>
                    </Card>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Card
                      elevation={0}
                      sx={{
                        bgcolor: alpha(theme.palette.warning.main, 0.05),
                        p: 2,
                        mb: 2,
                        borderRadius: 2,
                        border: `1px solid ${alpha(theme.palette.warning.main, 0.2)}`,
                      }}
                    >
                      <Typography variant="subtitle1" gutterBottom sx={{ color: theme.palette.warning.dark }}>
                        Weaknesses
                      </Typography>
                      <List dense>
                        {selectedStrategy.strengthsAndWeaknesses.weaknesses.map((weakness, index) => (
                          <ListItem key={index} sx={{ py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <WarningIcon color="warning" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={weakness} />
                          </ListItem>
                        ))}
                      </List>
                    </Card>
                  </Grid>
                </Grid>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Recommended Approach
                </Typography>
                
                <List>
                  {selectedStrategy.recommendedApproach.map((approach, index) => (
                    <ListItem key={index} sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <ArrowForwardIcon color="primary" />
                      </ListItemIcon>
                      <ListItemText primary={approach} />
                    </ListItem>
                  ))}
                </List>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Key Arguments to Make
                </Typography>
                
                {selectedStrategy.keyArgumentsToMake.map((argument, index) => (
                  <Accordion
                    key={index}
                    elevation={0}
                    sx={{
                      mb: 2,
                      border: `1px solid ${theme.palette.divider}`,
                      '&:before': { display: 'none' },
                      borderRadius: 1,
                      overflow: 'hidden',
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      sx={{ bgcolor: theme.palette.grey[50] }}
                    >
                      <Typography variant="subtitle1">{argument.title}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography variant="body1" paragraph>
                        {argument.details}
                      </Typography>
                      <Typography variant="subtitle2" gutterBottom>
                        Supporting Evidence:
                      </Typography>
                      <List dense disablePadding>
                        {argument.supportingEvidence.map((evidence, i) => (
                          <ListItem key={i} disablePadding>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckCircleIcon fontSize="small" color="primary" />
                            </ListItemIcon>
                            <ListItemText primary={evidence} />
                          </ListItem>
                        ))}
                      </List>
                    </AccordionDetails>
                  </Accordion>
                ))}
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Anticipated Counterarguments
                </Typography>
                
                {selectedStrategy.anticipatedCounterarguments.map((counter, index) => (
                  <Card
                    key={index}
                    elevation={0}
                    sx={{
                      mb: 2,
                      border: `1px solid ${theme.palette.divider}`,
                      borderRadius: 2,
                    }}
                  >
                    <CardContent>
                      <Typography variant="subtitle1" color="error" gutterBottom>
                        Opposing Argument:
                      </Typography>
                      <Typography variant="body1" paragraph>
                        "{counter.argument}"
                      </Typography>
                      <Typography variant="subtitle1" color="primary" gutterBottom>
                        Our Response:
                      </Typography>
                      <Typography variant="body1">
                        {counter.response}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Evidence Prioritization
                </Typography>
                
                <Grid container spacing={2}>
                  {selectedStrategy.evidencePrioritization.map((evidence, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 2,
                        }}
                      >
                        <CardContent>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="subtitle2">
                              Evidence #{evidence.evidenceId}
                            </Typography>
                            <Chip
                              label={evidence.importance}
                              size="small"
                              sx={{
                                bgcolor: getImportanceColor(evidence.importance) + '20',
                                color: getImportanceColor(evidence.importance),
                                fontWeight: 'medium',
                              }}
                            />
                          </Box>
                          <Typography variant="body2">
                            {evidence.usage}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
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
                  Strategy Information
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Case
                  </Typography>
                  <Typography variant="body1">
                    {selectedStrategy.caseName}
                  </Typography>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Generation Date
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(selectedStrategy.createdAt)}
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
                  placeholder="Add your notes about this strategy..."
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
                
                <Box sx={{ mt: 3 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<PsychologyIcon />}
                    onClick={() => {
                      handleCloseStrategy();
                      setSelectedCaseId(selectedStrategy.caseId);
                      handleGenerateStrategy();
                    }}
                  >
                    Regenerate Strategy
                  </Button>
                </Box>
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

export default StrategySimulator;