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
  Slider,
  Chip,
  Alert,
  IconButton,
  Tooltip,
  LinearProgress,
  useTheme,
} from '@mui/material';
import {
  Psychology as PsychologyIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Gavel as GavelIcon,
  ArrowForward as ArrowForwardIcon,
  Save as SaveIcon,
  ContentCopy as ContentCopyIcon,
  BarChart as BarChartIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Balance as BalanceIcon,
  Timeline as TimelineIcon,
  Person as PersonIcon,
  AttachMoney as AttachMoneyIcon,
  Lightbulb as LightbulbIcon,
} from '@mui/icons-material';
import {
  simulateTrialOutcome,
  selectTrialSimulations,
  updateTrialSimulationNotes,
} from '../../store/slices/aiToolsSlice';
import { selectAllCases } from '../../store/slices/casesSlice';

const TrialSimulator = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const trialSimulations = useSelector(selectTrialSimulations);
  const cases = useSelector(selectAllCases);
  
  const [selectedCaseId, setSelectedCaseId] = useState('');
  const [scenarioName, setScenarioName] = useState('');
  const [simulating, setSimulating] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [selectedSimulation, setSelectedSimulation] = useState(null);
  const [userNotes, setUserNotes] = useState('');
  const [copied, setCopied] = useState(false);
  
  // Mock cases if none exist in the store
  const mockCases = [
    { id: '1', name: 'Smith v. Johnson' },
    { id: '2', name: 'Estate of Williams' },
    { id: '3', name: 'Davis LLC v. Miller Corp' },
  ];
  
  const displayedCases = cases.length > 0 ? cases : mockCases;
  
  // Mock simulations if none exist in the store
  const mockSimulations = [
    {
      id: '1',
      caseId: '1',
      scenarioName: 'Base Scenario - Smith v. Johnson',
      overallAssessment: 'This simulation analyzes the likely outcome of Smith v. Johnson based on current evidence, legal strategy, and historical data from similar cases. The case presents moderate strength for the plaintiff with strong documentary evidence but some witness credibility concerns. The defendant has a solid contributory negligence argument that could significantly impact damages.',
      probabilityAssessment: {
        favorableOutcome: 0.65,
        settlementLikelihood: 0.72,
        trialLength: '8 days',
      },
      keyFactors: [
        {
          factor: 'Documentary Evidence Strength',
          impact: 'High Positive',
          details: 'The email chain and internal memos strongly support plaintiff\'s timeline and establish knowledge of the safety issue.'
        },
        {
          factor: 'Witness Credibility',
          impact: 'Moderate Concern',
          details: 'The inconsistencies in Johnson\'s testimony could be exploited during cross-examination, potentially undermining a key aspect of the case.'
        },
        {
          factor: 'Expert Testimony',
          impact: 'Positive',
          details: 'Our expert has stronger credentials and more direct experience than the opposing expert, which should give their testimony more weight.'
        },
        {
          factor: 'Jury Demographics',
          impact: 'Neutral',
          details: 'The likely jury pool in this jurisdiction has shown no significant bias in similar cases.'
        }
      ],
      sensitivityAnalysis: [
        {
          scenario: 'If motion to exclude Johnson\'s testimony is granted',
          outcomeChange: 'Probability of favorable outcome increases by 15%'
        },
        {
          scenario: 'If contributory negligence argument succeeds',
          outcomeChange: 'Damages likely reduced by 30-40%'
        },
        {
          scenario: 'If case proceeds to jury trial',
          outcomeChange: 'Higher variance in outcomes; 60% chance of higher damages than settlement, 40% chance of lower'
        }
      ],
      recommendedAdjustments: [
        'Strengthen Johnson\'s preparation to address inconsistencies in prior statements',
        'Develop additional visual exhibits to clarify timeline and causation',
        'Consider bringing in additional expert to address specific technical weakness',
        'Prepare more robust response to contributory negligence argument'
      ],
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '2',
      caseId: '3',
      scenarioName: 'Contract Interpretation Focus - Davis LLC v. Miller Corp',
      overallAssessment: 'This simulation evaluates the likely outcome of Davis LLC v. Miller Corp with a focus on contract interpretation issues. The case presents strong prospects for Davis LLC based on clear contract language and supporting course of dealing evidence. Miller Corp\'s primary defense relies on an ambiguous clause that, when read in context with the entire agreement, does not strongly support their position.',
      probabilityAssessment: {
        favorableOutcome: 0.78,
        settlementLikelihood: 0.65,
        trialLength: '5 days',
      },
      keyFactors: [
        {
          factor: 'Contract Language Clarity',
          impact: 'High Positive',
          details: 'The key provisions in sections 4.2 and 7.1 clearly support our interpretation when read together.'
        },
        {
          factor: 'Course of Dealing Evidence',
          impact: 'Strong Positive',
          details: 'Five years of consistent performance and communications strongly reinforce our interpretation of the agreement.'
        },
        {
          factor: 'Industry Expert Credibility',
          impact: 'Positive',
          details: 'Our expert has published extensively on industry standards and has testified successfully in similar cases.'
        },
        {
          factor: 'Judge Assignment',
          impact: 'Slightly Negative',
          details: 'The assigned judge has historically taken a strict textualist approach to contract interpretation.'
        }
      ],
      sensitivityAnalysis: [
        {
          scenario: 'If motion for summary judgment on contract interpretation is granted',
          outcomeChange: 'Case resolves favorably without full trial'
        },
        {
          scenario: 'If ambiguous clause is interpreted in defendant\'s favor',
          outcomeChange: 'Probability of favorable outcome decreases by 25%'
        },
        {
          scenario: 'If case proceeds to bench trial rather than jury',
          outcomeChange: 'More predictable outcome with 70% chance of favorable ruling'
        }
      ],
      recommendedAdjustments: [
        'Strengthen summary judgment motion with additional precedent cases',
        'Prepare alternative argument that addresses ambiguous clause directly',
        'Develop more comprehensive industry standards evidence',
        'Consider early settlement discussions with favorable terms'
      ],
      createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];
  
  const displayedSimulations = trialSimulations.length > 0 ? trialSimulations : mockSimulations;
  
  useEffect(() => {
    if (selectedSimulation) {
      const simulation = trialSimulations.find(s => s.id === selectedSimulation.id) || 
                        mockSimulations.find(s => s.id === selectedSimulation.id);
      if (simulation?.userNotes) {
        setUserNotes(simulation.userNotes);
      } else {
        setUserNotes('');
      }
    }
  }, [selectedSimulation, trialSimulations]);
  
  const handleCaseChange = (event) => {
    setSelectedCaseId(event.target.value);
  };
  
  const handleScenarioNameChange = (event) => {
    setScenarioName(event.target.value);
  };
  
  const handleSimulateOutcome = async () => {
    if (!selectedCaseId) return;
    
    setSimulating(true);
    setSimulationProgress(0);
    
    // Simulate simulation progress
    const timer = setInterval(() => {
      setSimulationProgress((oldProgress) => {
        const newProgress = Math.min(oldProgress + 5, 100);
        if (newProgress === 100) {
          clearInterval(timer);
        }
        return newProgress;
      });
    }, 300);
    
    try {
      // In a real app, this would call an AI service
      // For now, we'll simulate a successful simulation
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      // Dispatch action to simulate trial outcome
      dispatch(simulateTrialOutcome({
        caseId: selectedCaseId,
        name: scenarioName || `Scenario for Case ${selectedCaseId}`,
      }));
      
      // Find the newly generated simulation
      setTimeout(() => {
        const newSimulation = trialSimulations.find(s => s.caseId === selectedCaseId);
        if (newSimulation) {
          setSelectedSimulation(newSimulation);
        } else {
          // If using mock data, find the mock simulation for this case
          const mockSimulation = mockSimulations.find(s => s.caseId === selectedCaseId);
          if (mockSimulation) {
            setSelectedSimulation(mockSimulation);
          }
        }
        setSimulating(false);
      }, 500);
    } catch (error) {
      console.error('Trial simulation failed:', error);
      setSimulating(false);
    }
  };
  
  const handleViewSimulation = (simulation) => {
    setSelectedSimulation(simulation);
  };
  
  const handleCloseSimulation = () => {
    setSelectedSimulation(null);
    setUserNotes('');
  };
  
  const handleSaveNotes = () => {
    if (selectedSimulation) {
      dispatch(updateTrialSimulationNotes({
        id: selectedSimulation.id,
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
  
  const getImpactColor = (impact) => {
    if (impact.includes('Positive')) {
      return theme.palette.success.main;
    } else if (impact.includes('Concern') || impact.includes('Negative')) {
      return theme.palette.warning.main;
    } else {
      return theme.palette.info.main;
    }
  };
  
  const getImpactIcon = (impact) => {
    if (impact.includes('Positive')) {
      return <TrendingUpIcon sx={{ color: theme.palette.success.main }} />;
    } else if (impact.includes('Concern') || impact.includes('Negative')) {
      return <TrendingDownIcon sx={{ color: theme.palette.warning.main }} />;
    } else {
      return <ArrowForwardIcon sx={{ color: theme.palette.info.main }} />;
    }
  };
  
  const formatPercentage = (value) => {
    return `${Math.round(value * 100)}%`;
  };
  
  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Trial Outcome Simulator
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Simulate potential trial outcomes based on your case details and strategy.
        </Typography>
      </Box>
      
      {!selectedSimulation ? (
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
                Simulate Trial Outcome
              </Typography>
              
              <Typography variant="body1" paragraph>
                Our AI will analyze your case details and simulate potential trial outcomes based on evidence, legal precedents, and jurisdiction data.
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
              
              <TextField
                fullWidth
                label="Scenario Name (Optional)"
                value={scenarioName}
                onChange={handleScenarioNameChange}
                placeholder="e.g., Base Case, Witness Excluded, Settlement Focus"
                sx={{ mb: 3 }}
              />
              
              <Alert severity="info" sx={{ mb: 3 }}>
                <Typography variant="body2">
                  The trial simulator will analyze multiple factors to predict outcomes:
                </Typography>
                <List dense disablePadding sx={{ mt: 1 }}>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Evidence strength and admissibility" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Witness credibility assessment" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Jurisdiction-specific trends and precedents" />
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      <CheckCircleIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText primary="Judge and potential jury considerations" />
                  </ListItem>
                </List>
              </Alert>
              
              {simulating ? (
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <CircularProgress variant="determinate" value={simulationProgress} size={60} sx={{ mb: 2 }} />
                  <Typography variant="h6" gutterBottom>
                    Simulating Trial Outcomes
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Analyzing case factors and calculating probabilities...
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {simulationProgress}% complete
                  </Typography>
                </Box>
              ) : (
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  startIcon={<PsychologyIcon />}
                  onClick={handleSimulateOutcome}
                  disabled={!selectedCaseId}
                >
                  Simulate Outcome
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
                Simulation Features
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
                        <BarChartIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6" component="div">
                          Outcome Probabilities
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Statistical analysis of potential trial outcomes and settlement likelihood.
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
                        <TimelineIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6" component="div">
                          Sensitivity Analysis
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        How different factors and scenarios affect the predicted outcome.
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
                          Key Factor Analysis
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        Identification of the most influential factors affecting your case outcome.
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
                        <LightbulbIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="h6" component="div">
                          Strategic Recommendations
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        AI-generated suggestions to improve your case positioning and outcome.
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
                Previous Simulations
              </Typography>
              
              {displayedSimulations.length > 0 ? (
                <List>
                  {displayedSimulations.map((simulation) => (
                    <React.Fragment key={simulation.id}>
                      <ListItem
                        alignItems="flex-start"
                        sx={{ px: 0 }}
                        secondaryAction={
                          <Button
                            variant="outlined"
                            size="small"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => handleViewSimulation(simulation)}
                          >
                            View
                          </Button>
                        }
                      >
                        <ListItemIcon>
                          <BarChartIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText
                          primary={simulation.scenarioName}
                          secondary={
                            <React.Fragment>
                              <Typography variant="body2" color="text.secondary">
                                Generated on {formatDate(simulation.createdAt)}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: '80%' }}>
                                {simulation.overallAssessment.substring(0, 60)}...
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
                  No previous simulations found.
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
      ) : (
        <Box>
          <Button
            startIcon={<ArrowForwardIcon sx={{ transform: 'rotate(180deg)' }} />}
            onClick={handleCloseSimulation}
            sx={{ mb: 3 }}
          >
            Back to All Simulations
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
                    {selectedSimulation.scenarioName}
                  </Typography>
                  <Chip
                    label={`Generated ${formatDate(selectedSimulation.createdAt)}`}
                    size="small"
                    color="primary"
                    variant="outlined"
                  />
                </Box>
                
                <Typography variant="h6" gutterBottom>
                  Overall Assessment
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
                      {selectedSimulation.overallAssessment}
                    </Typography>
                    <Tooltip title={copied ? "Copied!" : "Copy to clipboard"}>
                      <IconButton onClick={() => handleCopyToClipboard(selectedSimulation.overallAssessment)}>
                        <ContentCopyIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Card>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Probability Assessment
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={4}>
                    <Card
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: `1px solid ${theme.palette.divider}`,
                        height: '100%',
                      }}
                    >
                      <Typography variant="subtitle1" gutterBottom>
                        Favorable Outcome
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Typography variant="h3" sx={{ fontWeight: 'medium', color: theme.palette.primary.main }}>
                          {formatPercentage(selectedSimulation.probabilityAssessment.favorableOutcome)}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={selectedSimulation.probabilityAssessment.favorableOutcome * 100}
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Probability of achieving a favorable verdict or settlement
                      </Typography>
                    </Card>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Card
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: `1px solid ${theme.palette.divider}`,
                        height: '100%',
                      }}
                    >
                      <Typography variant="subtitle1" gutterBottom>
                        Settlement Likelihood
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Typography variant="h3" sx={{ fontWeight: 'medium', color: theme.palette.secondary.main }}>
                          {formatPercentage(selectedSimulation.probabilityAssessment.settlementLikelihood)}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={selectedSimulation.probabilityAssessment.settlementLikelihood * 100}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          '& .MuiLinearProgress-bar': {
                            backgroundColor: theme.palette.secondary.main,
                          },
                        }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Probability of case resolving through settlement
                      </Typography>
                    </Card>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Card
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: `1px solid ${theme.palette.divider}`,
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="subtitle1" gutterBottom>
                        Estimated Trial Length
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <TimelineIcon sx={{ fontSize: 40, color: theme.palette.info.main, mr: 1 }} />
                        <Typography variant="h3" sx={{ fontWeight: 'medium' }}>
                          {selectedSimulation.probabilityAssessment.trialLength}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Estimated duration if case proceeds to trial
                      </Typography>
                    </Card>
                  </Grid>
                </Grid>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Key Factors
                </Typography>
                
                {selectedSimulation.keyFactors.map((factor, index) => (
                  <Card
                    key={index}
                    elevation={0}
                    sx={{
                      mb: 2,
                      borderRadius: 2,
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          {getImpactIcon(factor.impact)}
                          <Typography variant="subtitle1" sx={{ ml: 1 }}>
                            {factor.factor}
                          </Typography>
                        </Box>
                        <Chip
                          label={factor.impact}
                          size="small"
                          sx={{
                            bgcolor: getImpactColor(factor.impact) + '20',
                            color: getImpactColor(factor.impact),
                            fontWeight: 'medium',
                          }}
                        />
                      </Box>
                      <Typography variant="body2">
                        {factor.details}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Sensitivity Analysis
                </Typography>
                
                <Typography variant="body2" color="text.secondary" paragraph>
                  How different scenarios would affect the case outcome:
                </Typography>
                
                <List>
                  {selectedSimulation.sensitivityAnalysis.map((item, index) => (
                    <ListItem key={index} sx={{ px: 0, py: 1 }}>
                      <ListItemIcon>
                        <Chip
                          label={`Scenario ${index + 1}`}
                          size="small"
                          color="primary"
                        />
                      </ListItemIcon>
                      <ListItemText
                        primary={<Typography variant="subtitle2">{item.scenario}</Typography>}
                        secondary={item.outcomeChange}
                      />
                    </ListItem>
                  ))}
                </List>
                
                <Divider sx={{ my: 3 }} />
                
                <Typography variant="h6" gutterBottom>
                  Recommended Adjustments
                </Typography>
                
                <List>
                  {selectedSimulation.recommendedAdjustments.map((adjustment, index) => (
                    <ListItem key={index} sx={{ py: 0.5 }}>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <LightbulbIcon color="warning" />
                      </ListItemIcon>
                      <ListItemText primary={adjustment} />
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
                  Simulation Information
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Scenario
                  </Typography>
                  <Typography variant="body1">
                    {selectedSimulation.scenarioName}
                  </Typography>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Generation Date
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(selectedSimulation.createdAt)}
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
                  placeholder="Add your notes about this simulation..."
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
                      handleCloseSimulation();
                      setSelectedCaseId(selectedSimulation.caseId);
                      setScenarioName(`${selectedSimulation.scenarioName} (Updated)`);
                      handleSimulateOutcome();
                    }}
                  >
                    Run New Simulation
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

export default TrialSimulator;