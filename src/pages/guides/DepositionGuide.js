import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Button,
  TextField,
  IconButton,
  Tooltip,
  useTheme,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  RecordVoiceOver as RecordVoiceOverIcon,
  Gavel as GavelIcon,
  Assignment as AssignmentIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Lightbulb as LightbulbIcon,
  ContentCopy as ContentCopyIcon,
  Print as PrintIcon,
  Download as DownloadIcon,
  Search as SearchIcon,
  FormatQuote as FormatQuoteIcon,
  HelpOutline as HelpOutlineIcon,
  Block as BlockIcon,
  Psychology as PsychologyIcon,
} from '@mui/icons-material';

const DepositionGuide = () => {
  const theme = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);
  
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };
  
  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handlePrint = () => {
    window.print();
  };
  
  // Sample deposition questions by category
  const sampleQuestions = {
    background: [
      "Please state your full name and current address for the record.",
      "What is your current occupation and employer?",
      "How long have you been employed in your current position?",
      "Please describe your educational background and any professional certifications.",
      "Have you ever been deposed before? If so, when and in what context?"
    ],
    events: [
      "Where were you on [date of incident]?",
      "Please describe in detail what you observed on that date.",
      "What time did you first notice [relevant event]?",
      "Who else was present during this event?",
      "Did you take any notes or records regarding this incident?"
    ],
    documents: [
      "I'm showing you what has been marked as Exhibit A. Do you recognize this document?",
      "When did you first see this document?",
      "Did you participate in creating this document?",
      "Who else would have had access to this document?",
      "Is this document kept in the ordinary course of business?"
    ],
    expert: [
      "What specific methodology did you use in forming your opinion?",
      "What data or information did you rely upon?",
      "Have you published any articles or research on this subject?",
      "Have you testified as an expert in similar cases before?",
      "Would other experts in your field likely reach the same conclusion?"
    ]
  };
  
  // Deposition objections with explanations
  const objections = [
    {
      type: "Form of the Question",
      explanation: "Used when a question is vague, ambiguous, compound, argumentative, or leading.",
      example: "Objection, compound question. Please break it down into separate questions.",
      when: "When the question itself is improper in structure or presentation."
    },
    {
      type: "Asked and Answered",
      explanation: "Used when the question has already been asked and answered earlier in the deposition.",
      example: "Objection, asked and answered. The witness already addressed this in response to your earlier question.",
      when: "When opposing counsel is repetitive or attempting to get a different answer to the same question."
    },
    {
      type: "Calls for Speculation",
      explanation: "Used when the question asks the witness to guess or speculate about matters beyond their knowledge.",
      example: "Objection, calls for speculation. The witness has no basis to know what others were thinking.",
      when: "When the witness is being asked to guess about matters they couldn't know."
    },
    {
      type: "Assumes Facts Not in Evidence",
      explanation: "Used when a question contains an assumption that hasn't been established.",
      example: "Objection, assumes facts not in evidence. There's no testimony that my client was at the scene.",
      when: "When the question contains unproven assumptions presented as fact."
    },
    {
      type: "Attorney-Client Privilege",
      explanation: "Used to protect confidential communications between attorney and client.",
      example: "Objection, attorney-client privilege. Don't answer questions about our private conversations.",
      when: "When the question seeks information about confidential communications with counsel."
    },
    {
      type: "Calls for a Legal Conclusion",
      explanation: "Used when the witness is being asked to interpret the law or make legal determinations.",
      example: "Objection, calls for a legal conclusion. The witness is not qualified to determine what constitutes negligence.",
      when: "When the question asks the witness to apply legal standards or make legal judgments."
    }
  ];
  
  // Filter content based on search term
  const filteredObjections = searchTerm
    ? objections.filter(obj => 
        obj.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        obj.explanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        obj.example.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : objections;
  
  const filteredQuestions = searchTerm
    ? Object.fromEntries(
        Object.entries(sampleQuestions).map(([category, questions]) => [
          category,
          questions.filter(q => q.toLowerCase().includes(searchTerm.toLowerCase()))
        ]).filter(([_, questions]) => questions.length > 0)
      )
    : sampleQuestions;
  
  return (
    <Box sx={{ pb: 4 }} className="printable-content">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Deposition Guide
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Comprehensive guide for conducting and defending depositions effectively.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Print Guide">
            <IconButton onClick={handlePrint}>
              <PrintIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Download PDF">
            <IconButton>
              <DownloadIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
      
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search guide content..."
          value={searchTerm}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
          }}
        />
      </Box>
      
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
            <Typography variant="h5" gutterBottom>
              Deposition Fundamentals
            </Typography>
            
            <Typography variant="body1" paragraph>
              A deposition is a formal, out-of-court testimony given under oath as part of the discovery process. It allows attorneys to gather information, preserve testimony, and assess witness credibility before trial. This guide provides essential strategies and best practices for both taking and defending depositions effectively.
            </Typography>
            
            <Divider sx={{ my: 3 }} />
            
            <Typography variant="h6" gutterBottom>
              Preparing for a Deposition
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card
                  elevation={0}
                  sx={{
                    bgcolor: theme.palette.grey[50],
                    p: 2,
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <AssignmentIcon color="primary" sx={{ mr: 1 }} />
                    When Taking a Deposition
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Review all relevant documents and evidence" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Prepare an outline of topics and questions" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Research the witness's background and expertise" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Organize exhibits in advance" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="primary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Identify specific admissions you need" />
                    </ListItem>
                  </List>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card
                  elevation={0}
                  sx={{
                    bgcolor: theme.palette.grey[50],
                    p: 2,
                    borderRadius: 2,
                    height: '100%',
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                    <GavelIcon color="secondary" sx={{ mr: 1 }} />
                    When Defending a Deposition
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="secondary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Meet with your witness well in advance" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="secondary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Review all relevant documents with witness" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="secondary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Explain deposition procedures and rules" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="secondary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Prepare for likely areas of questioning" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon sx={{ minWidth: 36 }}>
                        <CheckCircleIcon color="secondary" fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Discuss proper demeanor and response techniques" />
                    </ListItem>
                  </List>
                </Card>
              </Grid>
            </Grid>
            
            <Divider sx={{ my: 3 }} />
            
            <Typography variant="h6" gutterBottom>
              Deposition Strategies
            </Typography>
            
            <Accordion
              elevation={0}
              sx={{
                mb: 2,
                border: `1px solid ${theme.palette.divider}`,
                '&:before': { display: 'none' },
                borderRadius: 1,
                overflow: 'hidden',
              }}
              defaultExpanded
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{ bgcolor: theme.palette.grey[50] }}
              >
                <Typography variant="subtitle1" sx={{ display: 'flex', alignItems: 'center' }}>
                  <RecordVoiceOverIcon color="primary" sx={{ mr: 1 }} />
                  Effective Questioning Techniques
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Use the Funnel Technique" 
                      secondary="Start with broad, open-ended questions and gradually narrow to specific details. This prevents witnesses from tailoring their testimony and helps uncover inconsistencies."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Listen Carefully to Answers" 
                      secondary="Don't just follow your outline. Listen to each answer and follow up on unexpected information or evasions. Often the best questions arise from the witness's answers."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Use Short, Clear Questions" 
                      secondary="Avoid compound or complex questions. Simple questions are harder to evade and create cleaner testimony for later use at trial."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Lock Down Details" 
                      secondary="Get specific about dates, times, locations, participants, and sequence of events. These details can be used later to impeach if the witness changes their story."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Know When to Stop" 
                      secondary="Once you've obtained a favorable admission, move on. Continuing to question on that topic only gives the witness a chance to qualify or explain away their admission."
                    />
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
            
            <Accordion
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
                <Typography variant="subtitle1" sx={{ display: 'flex', alignItems: 'center' }}>
                  <GavelIcon color="secondary" sx={{ mr: 1 }} />
                  Defending Your Witness
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="secondary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Make Appropriate Objections" 
                      secondary="Object to preserve the record, but remember that most objections don't prevent the witness from answering in a deposition (unlike at trial)."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="secondary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Take Breaks When Needed" 
                      secondary="If your witness appears confused or fatigued, request a break. This gives you an opportunity to refocus them (but never coach them on specific testimony)."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="secondary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Intervene for Clarity" 
                      secondary="If a question is genuinely unclear or compound, object and request that opposing counsel rephrase it for clarity."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="secondary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Protect Privileged Information" 
                      secondary="Be vigilant about questions that may elicit privileged information. Instruct your witness not to answer questions that invade attorney-client privilege."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <LightbulbIcon color="secondary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Consider Rehabilitation" 
                      secondary="If permitted in your jurisdiction, ask clarifying questions at the end to rehabilitate testimony or correct misunderstandings."
                    />
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
            
            <Accordion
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
                <Typography variant="subtitle1" sx={{ display: 'flex', alignItems: 'center' }}>
                  <WarningIcon color="error" sx={{ mr: 1 }} />
                  Common Pitfalls to Avoid
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <BlockIcon color="error" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Asking One Question Too Many" 
                      secondary="When you've received a favorable answer, resist the urge to ask follow-up questions that might allow the witness to qualify or weaken their testimony."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <BlockIcon color="error" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Telegraphing Importance" 
                      secondary="Don't signal to the witness which questions are most important to your case. Maintain a consistent demeanor regardless of the answer's significance."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <BlockIcon color="error" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Arguing With the Witness" 
                      secondary="Depositions are for gathering information, not convincing the witness. Save arguments for trial or motion practice."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <BlockIcon color="error" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Failing to Authenticate Documents" 
                      secondary="Always establish foundation for documents you intend to use later. Get the witness to authenticate documents while under oath."
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <BlockIcon color="error" />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Over-Coaching Your Witness" 
                      secondary="Excessive coaching can make testimony seem rehearsed and damage credibility. Focus on process and truthfulness rather than specific answers."
                    />
                  </ListItem>
                </List>
              </AccordionDetails>
            </Accordion>
            
            <Divider sx={{ my: 3 }} />
            
            <Typography variant="h6" gutterBottom>
              Witness Preparation Checklist
            </Typography>
            
            <Card
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
                mb: 3,
              }}
            >
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Review all relevant documents with witness" 
                    secondary="Ensure familiarity with key documents, but don't overwhelm with unnecessary details."
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Explain deposition procedures" 
                    secondary="Walk through the process, room setup, who will be present, and what to expect."
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Practice with sample questions" 
                    secondary="Conduct mock questioning sessions, including difficult questions they're likely to face."
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Teach proper answering techniques" 
                    secondary="Listen carefully, answer only what's asked, don't volunteer information, and don't guess."
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Discuss appropriate demeanor" 
                    secondary="Maintain professionalism, speak clearly, avoid argumentative responses, and stay calm."
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Review objection protocol" 
                    secondary="Explain when you might object and how they should proceed after an objection."
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckCircleIcon color="success" />
                  </ListItemIcon>
                  <ListItemText 
                    primary="Explain the importance of breaks" 
                    secondary="Encourage requesting breaks when needed, but caution against discussing testimony during breaks."
                  />
                </ListItem>
              </List>
            </Card>
            
            <Box sx={{ mb: 3 }}>
              <Card
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 2,
                  bgcolor: theme.palette.primary.main,
                  color: 'white',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                  <PsychologyIcon sx={{ fontSize: 40, mr: 2 }} />
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      AI-Powered Deposition Assistant
                    </Typography>
                    <Typography variant="body1" paragraph>
                      CaseBuddy's AI can help you prepare for depositions by analyzing case documents, suggesting questions, identifying potential weaknesses, and preparing your witnesses.
                    </Typography>
                    <Button 
                      variant="contained" 
                      color="secondary"
                      sx={{ color: 'white' }}
                    >
                      Try AI Deposition Prep
                    </Button>
                  </Box>
                </Box>
              </Card>
            </Box>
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
              Common Deposition Objections
            </Typography>
            
            {filteredObjections.length > 0 ? (
              filteredObjections.map((objection, index) => (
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
                    <Typography variant="subtitle2">
                      {objection.type}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" paragraph>
                      {objection.explanation}
                    </Typography>
                    <Box sx={{ 
                      p: 1.5, 
                      bgcolor: theme.palette.grey[50], 
                      borderRadius: 1,
                      borderLeft: `4px solid ${theme.palette.primary.main}`,
                      mb: 2
                    }}>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                        <FormatQuoteIcon sx={{ mr: 1, color: theme.palette.primary.main, fontSize: 18 }} />
                        {objection.example}
                      </Typography>
                    </Box>
                    <Typography variant="subtitle2" gutterBottom>
                      When to Use:
                    </Typography>
                    <Typography variant="body2">
                      {objection.when}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                No matching objections found.
              </Typography>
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
              Sample Deposition Questions
            </Typography>
            
            {Object.keys(filteredQuestions).length > 0 ? (
              Object.entries(filteredQuestions).map(([category, questions]) => (
                questions.length > 0 && (
                  <Accordion
                    key={category}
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
                      <Typography variant="subtitle2" sx={{ textTransform: 'capitalize' }}>
                        {category} Questions
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <List dense>
                        {questions.map((question, idx) => (
                          <ListItem 
                            key={idx}
                            secondaryAction={
                              <Tooltip title={copied ? "Copied!" : "Copy question"}>
                                <IconButton edge="end" onClick={() => handleCopyToClipboard(question)}>
                                  <ContentCopyIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            }
                          >
                            <ListItemIcon sx={{ minWidth: 28 }}>
                              <HelpOutlineIcon fontSize="small" color="primary" />
                            </ListItemIcon>
                            <ListItemText 
                              primary={question} 
                              primaryTypographyProps={{ variant: 'body2' }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </AccordionDetails>
                  </Accordion>
                )
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                No matching questions found.
              </Typography>
            )}
            
            <Button
              variant="outlined"
              fullWidth
              startIcon={<PsychologyIcon />}
              sx={{ mt: 2 }}
            >
              Generate Custom Questions
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DepositionGuide;