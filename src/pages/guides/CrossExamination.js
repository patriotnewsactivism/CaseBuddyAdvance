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
  Tab,
  Tabs,
  useTheme,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Gavel as GavelIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Lightbulb as LightbulbIcon,
  Print as PrintIcon,
  Download as DownloadIcon,
  Search as SearchIcon,
  Psychology as PsychologyIcon,
  FormatQuote as FormatQuoteIcon,
  QuestionAnswer as QuestionAnswerIcon,
  FactCheck as FactCheckIcon,
  Rule as RuleIcon,
  ThumbUp as ThumbUpIcon,
  ThumbDown as ThumbDownIcon,
} from '@mui/icons-material';

const CrossExamination = () => {
  const theme = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [tabValue, setTabValue] = useState(0);
  
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  const handlePrint = () => {
    window.print();
  };
  
  // Cross-examination principles
  const principles = [
    {
      title: "Only Ask Leading Questions",
      description: "Leading questions suggest the answer and can typically be answered with 'yes' or 'no.' They allow you to control the witness and the narrative. Never ask open-ended questions during cross-examination.",
      example: "Instead of asking 'What did you see?' ask 'You saw the defendant run the red light, correct?'",
      icon: <CheckCircleIcon color="primary" />
    },
    {
      title: "Never Ask a Question You Don't Know the Answer To",
      description: "Cross-examination is not for discovery. Only ask questions when you already know the answer from prior testimony, documents, or other evidence. Unexpected answers can damage your case.",
      example: "If you have a document showing the witness was at a location, you can safely ask questions confirming their presence there.",
      icon: <FactCheckIcon color="primary" />
    },
    {
      title: "One Fact Per Question",
      description: "Keep questions simple and focused on a single fact. Compound questions allow witnesses to evade or confuse issues by answering only part of the question.",
      example: "Instead of 'You were driving fast and ran the red light?' ask 'You were driving over the speed limit, correct?' followed by 'And you proceeded through the red light, correct?'",
      icon: <RuleIcon color="primary" />
    },
    {
      title: "Listen to the Answer",
      description: "Pay close attention to how the witness responds. Their exact words, hesitations, or evasions may provide opportunities for follow-up questions or impeachment.",
      example: "If a witness answers 'I don't recall' to a question about a key event, but previously gave detailed testimony about it, this creates an impeachment opportunity.",
      icon: <QuestionAnswerIcon color="primary" />
    },
    {
      title: "Don't Argue with the Witness",
      description: "If a witness gives a problematic answer, don't argue or show frustration. Instead, impeach them with prior inconsistent statements or other evidence, or simply move on if the point is minor.",
      example: "If a witness denies making a statement that contradicts their deposition, simply introduce the deposition transcript rather than arguing about what they said.",
      icon: <ThumbUpIcon color="primary" />
    },
    {
      title: "Know When to Stop",
      description: "Once you've made your point, move on. Continuing to question on a topic after getting favorable testimony risks allowing the witness to explain or qualify their answers.",
      example: "If the witness admits they didn't see the actual collision, stop questioning on that point rather than giving them a chance to explain what they did see.",
      icon: <CheckCircleIcon color="primary" />
    },
    {
      title: "Start and End Strong",
      description: "Begin and end your cross-examination with your strongest points. People remember what they hear first and last more than what comes in the middle.",
      example: "If you have evidence that directly contradicts the witness's key testimony, consider starting or ending with those questions.",
      icon: <ThumbUpIcon color="primary" />
    },
    {
      title: "Use Short Questions with Simple Language",
      description: "Avoid complex, lengthy questions or legal jargon. Simple questions are harder for witnesses to evade and easier for the jury to follow.",
      example: "Instead of 'Would you concur with the assertion that visibility was substantially impaired due to inclement weather conditions?' ask 'It was raining heavily, wasn't it?'",
      icon: <CheckCircleIcon color="primary" />
    },
    {
      title: "Control the Witness",
      description: "Don't allow the witness to give speeches or non-responsive answers. Ask the judge to instruct the witness to answer the question asked if they consistently evade.",
      example: "If a witness starts explaining beyond a yes/no answer, politely interrupt with 'Thank you, but my question was simply whether you saw the document.'",
      icon: <PsychologyIcon color="primary" />
    },
    {
      title: "Maintain a Professional Demeanor",
      description: "Always remain courteous and professional, regardless of the witness's behavior. Juries dislike attorneys who appear to bully or disrespect witnesses.",
      example: "Even when impeaching a witness who has clearly lied, maintain a calm, professional tone rather than showing anger or sarcasm.",
      icon: <ThumbUpIcon color="primary" />
    }
  ];
  
  // Cross-examination techniques
  const techniques = [
    {
      title: "Impeachment with Prior Inconsistent Statements",
      description: "Confront the witness with their own prior statements that contradict their current testimony.",
      steps: [
        "Commit the witness to their current testimony",
        "Confirm they previously made a statement on the same subject",
        "Establish the circumstances of the prior statement (time, place, etc.)",
        "Present the prior statement and confirm its accuracy",
        "Highlight the contradiction"
      ],
      example: "Q: You testified today that the light was green when you entered the intersection, correct?\nA: Yes.\nQ: You gave a deposition in this case on January 15th, correct?\nA: Yes.\nQ: You were under oath?\nA: Yes.\nQ: Turn to page 45, line 10. Didn't you testify, 'I'm not sure what color the light was'?",
      effectiveness: "Highly effective for undermining witness credibility"
    },
    {
      title: "Impeachment with Documentary Evidence",
      description: "Use documents to contradict witness testimony or refresh their recollection.",
      steps: [
        "Get the witness to commit to a fact",
        "Establish the document's authenticity and reliability",
        "Show the document contradicts the witness's testimony",
        "Have the witness acknowledge the contradiction"
      ],
      example: "Q: You testified you never received warning about the defect, correct?\nA: That's right.\nQ: I'm showing you what's been marked as Exhibit 12. This is an email sent to your account on March 3rd, correct?\nA: Yes.\nQ: And it specifically mentions the defect in the second paragraph, doesn't it?",
      effectiveness: "Very effective, especially with clear documentary contradictions"
    },
    {
      title: "Chaining Admissions",
      description: "Build a series of small, undeniable facts that lead to a larger conclusion the witness would not voluntarily admit.",
      steps: [
        "Start with undeniable facts the witness must concede",
        "Gradually build toward your conclusion with small, logical steps",
        "End with a question that establishes your point based on the prior admissions"
      ],
      example: "Q: Your company manufactures the product, correct?\nA: Yes.\nQ: Your company writes the warning labels?\nA: Yes.\nQ: You personally approve all warning labels?\nA: Yes.\nQ: The warning label doesn't mention this specific risk?\nA: No, it doesn't.\nQ: So your company failed to warn consumers about this risk?",
      effectiveness: "Effective for establishing key points through a witness who would resist direct admission"
    },
    {
      title: "Limiting the Witness",
      description: "Narrow the witness's testimony by establishing what they don't know or didn't observe.",
      steps: [
        "Establish the limits of the witness's knowledge or observations",
        "Get them to admit what they didn't see, hear, or know",
        "Use these limitations to minimize the impact of their testimony"
      ],
      example: "Q: You weren't looking at the intersection when the collision occurred, were you?\nA: No.\nQ: You didn't see the color of the traffic light?\nA: No.\nQ: You didn't see which car entered the intersection first?\nA: No.\nQ: In fact, you only looked up after hearing the crash, correct?\nA: Yes.",
      effectiveness: "Very effective for eyewitnesses with partial observations"
    },
    {
      title: "Challenging Expert Qualifications",
      description: "Undermine an expert witness by questioning their qualifications, methodology, or bias.",
      steps: [
        "Highlight limitations in education, training, or experience",
        "Identify areas of expertise they lack that are relevant to their opinions",
        "Establish they were paid for their testimony",
        "Question their methodology or show they didn't consider important factors"
      ],
      example: "Q: Your Ph.D. is in mechanical engineering, not materials science, correct?\nA: Yes.\nQ: You've never published peer-reviewed research on this specific type of polymer?\nA: No.\nQ: You're being paid $500 per hour for your testimony today?\nA: Yes.\nQ: And you didn't perform any physical tests on the actual product in this case?",
      effectiveness: "Can be very effective if the expert has clear vulnerabilities"
    },
    {
      title: "Looping",
      description: "Repeatedly return to a favorable answer to emphasize it for the jury.",
      steps: [
        "Get a favorable admission",
        "Ask several other questions on different topics",
        "Return to the favorable point with slightly different phrasing",
        "Repeat this pattern to emphasize the point"
      ],
      example: "Q: You didn't actually see the accident, correct?\nA: No, I didn't.\n[Several questions later]\nQ: So to be clear, you have no firsthand knowledge of how the collision occurred?\nA: That's correct.\n[More questions, then]\nQ: And just to confirm, your testimony about the cause of the accident is just your speculation, not something you witnessed?",
      effectiveness: "Good for emphasizing key points without appearing repetitive"
    },
    {
      title: "Challenging Perception",
      description: "Question the witness's ability to perceive the events they're testifying about.",
      steps: [
        "Establish factors that limited perception (distance, lighting, obstructions, etc.)",
        "Determine if physical limitations affected perception (vision problems, hearing issues)",
        "Question the duration of their observation",
        "Establish distractions that may have affected attention"
      ],
      example: "Q: You were about 100 feet away from the incident?\nA: Yes.\nQ: It was dusk, around 8:30 PM in November?\nA: Yes.\nQ: There were no streetlights in that area?\nA: Correct.\nQ: And you weren't wearing your prescription glasses at the time?",
      effectiveness: "Very effective for eyewitness testimony"
    },
    {
      title: "Challenging Memory",
      description: "Question the witness's ability to accurately remember the events they're testifying about.",
      steps: [
        "Establish the time elapsed since the event",
        "Identify other similar events that might cause confusion",
        "Question their memory of other details from the same time period",
        "Establish factors that might have affected memory formation (stress, focus elsewhere)"
      ],
      example: "Q: The incident happened three years ago?\nA: Yes.\nQ: You've been to that restaurant at least 20 times since then?\nA: Probably.\nQ: You don't remember what you ordered that night, do you?\nA: No.\nQ: You don't remember what you were wearing?\nA: No.\nQ: But you claim to remember exactly what the server said to you?",
      effectiveness: "Effective for testimony about events from the distant past"
    },
    {
      title: "Challenging Bias",
      description: "Expose reasons why the witness might not be objective or truthful.",
      steps: [
        "Establish relationship to parties (family, friendship, financial)",
        "Identify personal interest in the outcome of the case",
        "Expose prior conflicts or animosity",
        "Reveal prior consistent statements showing predetermined views"
      ],
      example: "Q: You've been best friends with the defendant for 15 years?\nA: Yes.\nQ: You socialize together weekly?\nA: Yes.\nQ: You're the godparent to his child?\nA: Yes.\nQ: And you'd like to see him win this case?\nA: I want to see justice done.\nQ: But you wouldn't want to see your best friend lose, would you?",
      effectiveness: "Very effective when clear bias exists"
    },
    {
      title: "Using Silence",
      description: "Strategic use of silence after a damaging answer to draw attention to it.",
      steps: [
        "Ask a question that elicits a damaging admission",
        "When the witness answers, maintain eye contact and remain silent for a few seconds",
        "Move on to another topic without comment"
      ],
      example: "Q: You never inspected the equipment before authorizing its use?\nA: No, I didn't.\n[Silence for 3-5 seconds while maintaining eye contact]\nQ: Let's move on to discuss the company safety policies...",
      effectiveness: "Subtle but effective for emphasizing important points"
    }
  ];
  
  // Common cross-examination mistakes
  const mistakes = [
    {
      mistake: "Asking 'One Question Too Many'",
      description: "After getting the answer you want, asking an additional question that allows the witness to explain or qualify their response.",
      example: "Good stopping point: Q: 'You didn't see the actual collision?' A: 'No.'\nOne question too many: Q: 'Why not?' A: 'Because I was focused on the defendant running the red light.'",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Open-Ended Questions",
      description: "Asking questions that invite narrative responses rather than using leading questions that control the witness.",
      example: "Instead of 'Tell me what happened that night,' ask 'You left the bar at midnight, correct?'",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Arguing with the Witness",
      description: "Engaging in back-and-forth arguments with a hostile witness rather than moving on or impeaching them.",
      example: "Witness: 'That's not what I meant.' Attorney: 'Yes it is, you just said it!' (Instead, refer to the record or move on)",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Showing Anger or Frustration",
      description: "Losing your composure when a witness is evasive or hostile, which can alienate the jury.",
      example: "Sighing loudly, rolling eyes, or using a sarcastic tone when addressing a difficult witness.",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Asking Compound Questions",
      description: "Combining multiple facts into one question, allowing the witness to answer selectively or claim confusion.",
      example: "Q: 'You were speeding, not paying attention, and ran the red light, right?' (Instead, ask about each fact separately)",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Not Listening to Answers",
      description: "Following a script so rigidly that you miss unexpected answers that could provide new opportunities.",
      example: "Missing when a witness inadvertently admits something helpful because you're focused on your next planned question.",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Asking for Explanations",
      description: "Asking 'why' questions that invite the witness to provide justifications or explanations for their actions.",
      example: "Instead of 'Why did you leave the scene?' ask 'You left the scene before the police arrived, correct?'",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Telegraphing Your Strategy",
      description: "Making your impeachment strategy obvious before you've locked the witness into their testimony.",
      example: "Showing or referencing a contradictory document before the witness has fully committed to their version of events.",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Failing to Prepare Thoroughly",
      description: "Not knowing all prior statements, relevant documents, and potential answers before cross-examination.",
      example: "Being surprised by the content of your own exhibits or prior statements of the witness.",
      icon: <ThumbDownIcon color="error" />
    },
    {
      mistake: "Asking Questions You Don't Need",
      description: "Conducting cross-examination when the direct examination didn't hurt your case or the witness has nothing relevant to add.",
      example: "Sometimes the best cross-examination is simply: 'No questions, Your Honor.'",
      icon: <ThumbDownIcon color="error" />
    }
  ];
  
  // Filter content based on search term
  const filterContent = (content) => {
    if (!searchTerm) return content;
    
    const searchLower = searchTerm.toLowerCase();
    
    return content.filter(item => 
      (item.title && item.title.toLowerCase().includes(searchLower)) ||
      (item.description && item.description.toLowerCase().includes(searchLower)) ||
      (item.example && item.example.toLowerCase().includes(searchLower)) ||
      (item.mistake && item.mistake.toLowerCase().includes(searchLower))
    );
  };
  
  const filteredPrinciples = filterContent(principles);
  const filteredTechniques = filterContent(techniques);
  const filteredMistakes = filterContent(mistakes);
  
  return (
    <Box sx={{ p: 3 }}>
      <Paper elevation={0} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h4" component="h1" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
            <GavelIcon sx={{ mr: 1, color: theme.palette.primary.main }} />
            Cross-Examination Guide
          </Typography>
          <Box>
            <Tooltip title="Print Guide">
              <IconButton onClick={handlePrint}>
                <PrintIcon />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
        
        <Typography variant="body1" paragraph>
          Cross-examination is often described as the greatest legal engine ever invented for the discovery of truth. This guide provides principles, techniques, and common mistakes to avoid when conducting cross-examination of witnesses.
        </Typography>
        
        <TextField
          fullWidth
          variant="outlined"
          label="Search Guide"
          value={searchTerm}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />,
          }}
          sx={{ mb: 3 }}
        />
        
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ mb: 2 }}>
          <Tab label="Core Principles" />
          <Tab label="Techniques" />
          <Tab label="Common Mistakes" />
        </Tabs>
      </Paper>
      
      {tabValue === 0 && (
        <Grid container spacing={3}>
          {filteredPrinciples.map((principle, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card elevation={2}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                    {principle.icon}
                    <Typography variant="h6" component="h2" sx={{ ml: 1 }}>
                      {principle.title}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body1" paragraph>
                    {principle.description}
                  </Typography>
                  <Box sx={{ backgroundColor: 'background.default', p: 2, borderRadius: 1 }}>
                    <Typography variant="subtitle2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <FormatQuoteIcon sx={{ mr: 1, fontSize: 18, color: theme.palette.secondary.main }} />
                      Example:
                    </Typography>
                    <Typography variant="body2">
                      {principle.example}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      
      {tabValue === 1 && (
        <Grid container spacing={3}>
          {filteredTechniques.map((technique, index) => (
            <Grid item xs={12} key={index}>
              <Accordion defaultExpanded={index === 0}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="h6">{technique.title}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body1" paragraph>
                    {technique.description}
                  </Typography>
                  
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2 }}>
                    Steps:
                  </Typography>
                  <List dense>
                    {technique.steps.map((step, stepIndex) => (
                      <ListItem key={stepIndex}>
                        <ListItemIcon>
                          <CheckCircleIcon color="primary" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary={step} />
                      </ListItem>
                    ))}
                  </List>
                  
                  <Box sx={{ backgroundColor: 'background.default', p: 2, borderRadius: 1, mt: 2 }}>
                    <Typography variant="subtitle2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <FormatQuoteIcon sx={{ mr: 1, fontSize: 18, color: theme.palette.secondary.main }} />
                      Example:
                    </Typography>
                    <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
                      {technique.example}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mt: 2, display: 'flex', alignItems: 'center' }}>
                    <Typography variant="subtitle2" sx={{ mr: 1 }}>
                      Effectiveness:
                    </Typography>
                    <Chip 
                      label={technique.effectiveness} 
                      color="primary" 
                      size="small" 
                      variant="outlined" 
                    />
                  </Box>
                </AccordionDetails>
              </Accordion>
            </Grid>
          ))}
        </Grid>
      )}
      
      {tabValue === 2 && (
        <Grid container spacing={3}>
          {filteredMistakes.map((mistake, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card elevation={2}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                    {mistake.icon}
                    <Typography variant="h6" component="h2" sx={{ ml: 1 }}>
                      {mistake.mistake}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body1" paragraph>
                    {mistake.description}
                  </Typography>
                  <Box sx={{ backgroundColor: 'background.default', p: 2, borderRadius: 1 }}>
                    <Typography variant="subtitle2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <FormatQuoteIcon sx={{ mr: 1, fontSize: 18, color: theme.palette.secondary.main }} />
                      Example:
                    </Typography>
                    <Typography variant="body2">
                      {mistake.example}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default CrossExamination;