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
  Person as PersonIcon,
  People as PeopleIcon,
  RecordVoiceOver as RecordVoiceOverIcon,
  Visibility as VisibilityIcon,
  AccessTime as AccessTimeIcon,
  Grading as GradingIcon,
  Psychology as PsychologyIcon,
} from '@mui/icons-material';

const CourtroomEtiquette = () => {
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
  
  // Courtroom etiquette tips by category
  const etiquetteTips = {
    general: [
      {
        title: "Arrive Early",
        description: "Always arrive at least 30 minutes before scheduled court appearances. This allows time for security screening, finding the correct courtroom, and reviewing materials before proceedings begin.",
        icon: <AccessTimeIcon color="primary" />
      },
      {
        title: "Proper Attire",
        description: "Dress professionally and conservatively. For attorneys, wear business attire (suits). For clients, business attire is recommended, but at minimum clean, pressed business casual clothing.",
        icon: <PersonIcon color="primary" />
      },
      {
        title: "Courtroom Entry",
        description: "When entering or leaving while court is in session, do so quietly. If the judge is speaking, wait at the door until they finish before entering.",
        icon: <VisibilityIcon color="primary" />
      },
      {
        title: "Electronic Devices",
        description: "Silence all electronic devices before entering the courtroom. Many courts prohibit phone use entirely; check local rules. Never record proceedings without explicit permission.",
        icon: <WarningIcon color="error" />
      },
      {
        title: "Respect Court Staff",
        description: "Be courteous to all court personnel, including clerks, bailiffs, and court reporters. They can be valuable allies and significantly impact how smoothly proceedings go.",
        icon: <PeopleIcon color="primary" />
      }
    ],
    addressing: [
      {
        title: "Addressing the Judge",
        description: "Always address the judge as 'Your Honor' in state courts or 'Judge [Last Name]' in federal courts. Stand when speaking to the judge unless instructed otherwise.",
        icon: <GavelIcon color="primary" />
      },
      {
        title: "Speaking in Court",
        description: "Speak clearly, slowly, and loudly enough to be heard. Never interrupt the judge or opposing counsel. Wait until you are recognized before speaking.",
        icon: <RecordVoiceOverIcon color="primary" />
      },
      {
        title: "Formal Language",
        description: "Use formal language and avoid slang, colloquialisms, or overly technical jargon when addressing the court. Clarity and precision are essential.",
        icon: <GradingIcon color="primary" />
      },
      {
        title: "Opposing Counsel",
        description: "Refer to opposing counsel as 'counsel' or 'Mr./Ms./Mx. [Last Name]' rather than by first name. Maintain professional courtesy even during contentious proceedings.",
        icon: <PersonIcon color="primary" />
      },
      {
        title: "Objections",
        description: "Stand when making objections. State the objection concisely with legal basis (e.g., 'Objection, hearsay'). Do not elaborate unless asked by the judge.",
        icon: <WarningIcon color="primary" />
      }
    ],
    behavior: [
      {
        title: "Maintain Composure",
        description: "Control your emotions regardless of proceedings. Avoid visible reactions to testimony or rulings, including facial expressions, sighs, or head shaking.",
        icon: <CheckCircleIcon color="primary" />
      },
      {
        title: "Respect for Proceedings",
        description: "Stand when the judge enters or leaves the courtroom. Stand when the jury enters or leaves. Stand when addressing the court or when being addressed by the judge.",
        icon: <GavelIcon color="primary" />
      },
      {
        title: "No Side Conversations",
        description: "Avoid whispering or having side conversations during proceedings. If you must communicate with co-counsel or your client, do so in writing or request a brief recess.",
        icon: <WarningIcon color="error" />
      },
      {
        title: "Handling Exhibits",
        description: "Ask permission before approaching witnesses with exhibits. Provide copies to opposing counsel and the court before referencing them. Handle court documents with care.",
        icon: <VisibilityIcon color="primary" />
      },
      {
        title: "Addressing Mistakes",
        description: "If you make a mistake, acknowledge it promptly and apologize to the court. Correct any misstatements or errors as soon as you become aware of them.",
        icon: <CheckCircleIcon color="primary" />
      }
    ],
    jury: [
      {
        title: "Jury Interaction",
        description: "Never interact with jurors outside the courtroom. Inside the courtroom, maintain a respectful demeanor and professional appearance at all times, even during breaks.",
        icon: <PeopleIcon color="primary" />
      },
      {
        title: "Visual Presentation",
        description: "When presenting to a jury, maintain eye contact, speak clearly, and use visual aids effectively. Avoid legal jargon that jurors may not understand.",
        icon: <VisibilityIcon color="primary" />
      },
      {
        title: "Jury Instructions",
        description: "Pay close attention during jury instructions. Do not visibly react to instructions that may be unfavorable to your case.",
        icon: <GradingIcon color="primary" />
      },
      {
        title: "Voir Dire Conduct",
        description: "During jury selection, be respectful of potential jurors' time and privacy. Ask clear questions and listen attentively to responses.",
        icon: <RecordVoiceOverIcon color="primary" />
      },
      {
        title: "Closing Arguments",
        description: "Be mindful of time limits for closing arguments. Focus on key evidence and themes. Maintain a respectful tone toward opposing counsel and their case.",
        icon: <AccessTimeIcon color="primary" />
      }
    ]
  };
  
  // Common courtroom mistakes to avoid
  const commonMistakes = [
    {
      mistake: "Being Unprepared",
      consequences: "Damages credibility with the court, may lead to adverse rulings, and can negatively impact client outcomes.",
      solution: "Create comprehensive checklists for each appearance. Review all relevant documents, rules, and precedents beforehand."
    },
    {
      mistake: "Interrupting the Judge",
      consequences: "Shows disrespect, irritates the judge, and can result in unfavorable treatment throughout proceedings.",
      solution: "Always wait until the judge finishes speaking. If you need to respond, ask permission: 'Your Honor, may I be heard on that point?'"
    },
    {
      mistake: "Arguing After Ruling",
      consequences: "Wastes court time, annoys the judge, and rarely changes the outcome. May lead to sanctions in extreme cases.",
      solution: "Accept rulings gracefully. If necessary, make a brief record for appeal and move on. Save detailed arguments for appropriate motions."
    },
    {
      mistake: "Disorganized Presentation",
      consequences: "Confuses the court and jury, weakens persuasiveness, and diminishes the effectiveness of your arguments.",
      solution: "Prepare a clear outline. Practice presentations. Use visual aids when appropriate. Have documents well-organized and easily accessible."
    },
    {
      mistake: "Disrespecting Court Staff",
      consequences: "Creates unnecessary obstacles, as staff have significant influence on scheduling and procedural matters.",
      solution: "Treat all court personnel with courtesy and respect. Learn names of regular staff and build professional relationships."
    },
    {
      mistake: "Inappropriate Attire",
      consequences: "Creates negative first impression, suggests lack of respect for proceedings, and can undermine credibility.",
      solution: "Dress conservatively and professionally. Ensure clients understand appropriate courtroom attire expectations."
    },
    {
      mistake: "Speaking Too Quickly",
      consequences: "Makes it difficult for the court reporter to create an accurate record and may confuse the judge or jury.",
      solution: "Practice speaking at a measured pace. Watch for cues that you need to slow down. Pause between important points."
    }
  ];
  
  // Judge-specific etiquette tips
  const judgeEtiquette = [
    {
      tip: "Research the Judge",
      description: "Before appearing, research the judge's preferences, pet peeves, and typical courtroom procedures. Many judges have published guidelines or standing orders."
    },
    {
      tip: "Respect Time Limits",
      description: "If the judge sets time limits for arguments or presentations, adhere to them strictly. Have a timer or watch visible to track your time."
    },
    {
      tip: "Acknowledge Rulings",
      description: "When the judge makes a ruling, acknowledge it with 'Thank you, Your Honor' or 'I understand, Your Honor' even if unfavorable."
    },
    {
      tip: "Be Candid About Law",
      description: "Always be honest about controlling legal authority, including adverse precedent. Your ethical obligation is to the court first."
    },
    {
      tip: "Avoid Personalizing Arguments",
      description: "Focus on the legal issues, not personalities. Never suggest the judge is biased or has made an error; instead, respectfully request reconsideration."
    }
  ];
  
  // Filter content based on search term
  const filterContent = (content) => {
    if (!searchTerm) return content;
    
    const searchLower = searchTerm.toLowerCase();
    
    if (Array.isArray(content)) {
      return content.filter(item => 
        (item.title && item.title.toLowerCase().includes(searchLower)) ||
        (item.description && item.description.toLowerCase().includes(searchLower)) ||
        (item.mistake && item.mistake.toLowerCase().includes(searchLower)) ||
        (item.consequences && item.consequences.toLowerCase().includes(searchLower)) ||
        (item.solution && item.solution.toLowerCase().includes(searchLower)) ||
        (item.tip && item.tip.toLowerCase().includes(searchLower))
      );
    }
    
    return Object.fromEntries(
      Object.entries(content).map(([category, items]) => [
        category,
        items.filter(item => 
          (item.title && item.title.toLowerCase().includes(searchLower)) ||
          (item.description && item.description.toLowerCase().includes(searchLower))
        )
      ]).filter(([_, items]) => items.length > 0)
    );
  };
  
  const filteredEtiquetteTips = filterContent(etiquetteTips);
  const filteredMistakes = filterContent(commonMistakes);
  const filteredJudgeEtiquette = filterContent(judgeEtiquette);
  
  return (
    <Box sx={{ pb: 4 }} className="printable-content">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Courtroom Etiquette Guide
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Essential protocols and best practices for professional courtroom conduct.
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
      
      <Paper
        elevation={0}
        sx={{
          borderRadius: 2,
          border: `1px solid ${theme.palette.divider}`,
          mb: 3,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ px: 2, pt: 2 }}
          >
            <Tab label="General Etiquette" />
            <Tab label="Addressing the Court" />
            <Tab label="Courtroom Behavior" />
            <Tab label="Jury Considerations" />
          </Tabs>
        </Box>
        
        <Box sx={{ p: 3 }}>
          {/* General Etiquette Tab */}
          {tabValue === 0 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                General Courtroom Etiquette
              </Typography>
              <Typography variant="body1" paragraph>
                Proper courtroom etiquette demonstrates respect for the legal process and can significantly impact how you and your case are perceived. These general guidelines apply to all court appearances.
              </Typography>
              
              <Grid container spacing={3}>
                {Object.keys(filteredEtiquetteTips).includes('general') && filteredEtiquetteTips.general.length > 0 ? (
                  filteredEtiquetteTips.general.map((tip, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          height: '100%',
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 2,
                        }}
                      >
                        <CardContent>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <Box sx={{ mr: 2, mt: 0.5 }}>
                              {tip.icon}
                            </Box>
                            <Box>
                              <Typography variant="subtitle1" gutterBottom>
                                {tip.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {tip.description}
                              </Typography>
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                ) : (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      No matching etiquette tips found.
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
          
          {/* Addressing the Court Tab */}
          {tabValue === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Addressing the Court
              </Typography>
              <Typography variant="body1" paragraph>
                How you address the judge, opposing counsel, witnesses, and other court personnel is a critical aspect of courtroom etiquette. These guidelines will help you communicate effectively and respectfully.
              </Typography>
              
              <Grid container spacing={3}>
                {Object.keys(filteredEtiquetteTips).includes('addressing') && filteredEtiquetteTips.addressing.length > 0 ? (
                  filteredEtiquetteTips.addressing.map((tip, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          height: '100%',
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 2,
                        }}
                      >
                        <CardContent>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <Box sx={{ mr: 2, mt: 0.5 }}>
                              {tip.icon}
                            </Box>
                            <Box>
                              <Typography variant="subtitle1" gutterBottom>
                                {tip.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {tip.description}
                              </Typography>
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                ) : (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      No matching etiquette tips found.
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
          
          {/* Courtroom Behavior Tab */}
          {tabValue === 2 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Courtroom Behavior
              </Typography>
              <Typography variant="body1" paragraph>
                Your behavior in the courtroom is constantly observed by the judge, jury, opposing counsel, and your client. These guidelines will help you maintain appropriate conduct throughout proceedings.
              </Typography>
              
              <Grid container spacing={3}>
                {Object.keys(filteredEtiquetteTips).includes('behavior') && filteredEtiquetteTips.behavior.length > 0 ? (
                  filteredEtiquetteTips.behavior.map((tip, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          height: '100%',
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 2,
                        }}
                      >
                        <CardContent>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <Box sx={{ mr: 2, mt: 0.5 }}>
                              {tip.icon}
                            </Box>
                            <Box>
                              <Typography variant="subtitle1" gutterBottom>
                                {tip.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {tip.description}
                              </Typography>
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                ) : (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      No matching etiquette tips found.
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
          
          {/* Jury Considerations Tab */}
          {tabValue === 3 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Jury Considerations
              </Typography>
              <Typography variant="body1" paragraph>
                When presenting before a jury, additional etiquette considerations apply. These guidelines will help you make a positive impression on jurors while maintaining proper courtroom decorum.
              </Typography>
              
              <Grid container spacing={3}>
                {Object.keys(filteredEtiquetteTips).includes('jury') && filteredEtiquetteTips.jury.length > 0 ? (
                  filteredEtiquetteTips.jury.map((tip, index) => (
                    <Grid item xs={12} md={6} key={index}>
                      <Card
                        elevation={0}
                        sx={{
                          height: '100%',
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 2,
                        }}
                      >
                        <CardContent>
                          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <Box sx={{ mr: 2, mt: 0.5 }}>
                              {tip.icon}
                            </Box>
                            <Box>
                              <Typography variant="subtitle1" gutterBottom>
                                {tip.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {tip.description}
                              </Typography>
                            </Box>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                ) : (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      No matching etiquette tips found.
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}
        </Box>
      </Paper>
      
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
              Common Courtroom Mistakes to Avoid
            </Typography>
            
            {filteredMistakes.length > 0 ? (
              filteredMistakes.map((item, index) => (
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
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <WarningIcon color="error" sx={{ mr: 1 }} />
                      <Typography variant="subtitle1">{item.mistake}</Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="subtitle2" gutterBottom>
                      Potential Consequences:
                    </Typography>
                    <Typography variant="body2" paragraph>
                      {item.consequences}
                    </Typography>
                    <Typography variant="subtitle2" gutterBottom>
                      Solution:
                    </Typography>
                    <Typography variant="body2">
                      {item.solution}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                No matching mistakes found.
              </Typography>
            )}
            
            <Box sx={{ mt: 3 }}>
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
                      AI Courtroom Preparation
                    </Typography>
                    <Typography variant="body1" paragraph>
                      CaseBuddy's AI can help you prepare for specific courtrooms by analyzing judge tendencies, local rules, and providing customized etiquette guidance for your jurisdiction.
                    </Typography>
                    <Button 
                      variant="contained" 
                      color="secondary"
                      sx={{ color: 'white' }}
                    >
                      Try AI Court Prep
                    </Button>
                  </Box>
                </Box>
              </Card>
            </Box>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={5}>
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
              Judge-Specific Etiquette
            </Typography>
            
            <Typography variant="body2" paragraph>
              Different judges have different expectations and preferences. These tips will help you navigate judge-specific etiquette requirements.
            </Typography>
            
            {filteredJudgeEtiquette.length > 0 ? (
              <List>
                {filteredJudgeEtiquette.map((item, index) => (
                  <ListItem key={index} alignItems="flex-start" sx={{ px: 0 }}>
                    <ListItemIcon sx={{ mt: 0.5 }}>
                      <GavelIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText
                      primary={<Typography variant="subtitle2">{item.tip}</Typography>}
                      secondary={item.description}
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No matching judge etiquette tips found.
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
              Client Preparation Checklist
            </Typography>
            
            <Typography variant="body2" paragraph>
              Ensure your clients understand courtroom etiquette with this preparation checklist:
            </Typography>
            
            <List>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleIcon color="success" />
                </ListItemIcon>
                <ListItemText 
                  primary="Dress Code" 
                  secondary="Explain appropriate attire: business professional or conservative business casual. No jeans, t-shirts, or revealing clothing."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleIcon color="success" />
                </ListItemIcon>
                <ListItemText 
                  primary="Addressing the Court" 
                  secondary="Instruct client to address the judge as 'Your Honor' and to stand when speaking to the court unless instructed otherwise."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleIcon color="success" />
                </ListItemIcon>
                <ListItemText 
                  primary="Emotional Control" 
                  secondary="Emphasize the importance of maintaining composure regardless of proceedings. No outbursts, visible reactions, or inappropriate comments."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleIcon color="success" />
                </ListItemIcon>
                <ListItemText 
                  primary="Electronic Devices" 
                  secondary="Remind client to silence or turn off all electronic devices. Many courts prohibit phone use entirely."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleIcon color="success" />
                </ListItemIcon>
                <ListItemText 
                  primary="Communication in Court" 
                  secondary="Explain that they should not speak out or interrupt. If they need to communicate with you, they should write a note or whisper very quietly."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleIcon color="success" />
                </ListItemIcon>
                <ListItemText 
                  primary="Courtroom Procedures" 
                  secondary="Brief client on when to stand (judge/jury entering/leaving, when addressing the court) and general flow of proceedings."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircleIcon color="success" />
                </ListItemIcon>
                <ListItemText 
                  primary="Arrival Time" 
                  secondary="Instruct client to arrive at least 30 minutes early to allow for security screening and finding the courtroom."
                />
              </ListItem>
            </List>
            
            <Button
              variant="outlined"
              fullWidth
              startIcon={<DownloadIcon />}
              sx={{ mt: 2 }}
            >
              Download Client Prep Sheet
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CourtroomEtiquette;