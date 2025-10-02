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
  Rule as RuleIcon,
  Block as BlockIcon,
  Balance as BalanceIcon,
  Psychology as PsychologyIcon,
  FormatQuote as FormatQuoteIcon,
  FactCheck as FactCheckIcon,
  Fingerprint as FingerprintIcon,
  Description as DescriptionIcon,
} from '@mui/icons-material';

const EvidenceRules = () => {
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
  
  // Federal Rules of Evidence - Key Rules
  const evidenceRules = [
    {
      number: "Rule 401",
      title: "Test for Relevant Evidence",
      description: "Evidence is relevant if: (a) it has any tendency to make a fact more or less probable than it would be without the evidence; and (b) the fact is of consequence in determining the action.",
      category: "relevance",
      keyPoints: [
        "Low threshold for relevance",
        "Must relate to a fact that matters to the case",
        "Logical connection required, not certainty"
      ],
      example: "In a car accident case, evidence of the defendant's speed is relevant because it makes the fact of negligence more probable."
    },
    {
      number: "Rule 403",
      title: "Excluding Relevant Evidence for Prejudice, Confusion, Waste of Time, or Other Reasons",
      description: "The court may exclude relevant evidence if its probative value is substantially outweighed by a danger of one or more of the following: unfair prejudice, confusing the issues, misleading the jury, undue delay, wasting time, or needlessly presenting cumulative evidence.",
      category: "relevance",
      keyPoints: [
        "Balancing test: probative value vs. prejudicial effect",
        "Court has discretion to exclude otherwise relevant evidence",
        "Requires 'substantially outweighed' - high threshold for exclusion"
      ],
      example: "Gruesome crime scene photos may be excluded if their shock value substantially outweighs their probative value in showing the manner of death."
    },
    {
      number: "Rule 602",
      title: "Need for Personal Knowledge",
      description: "A witness may testify to a matter only if evidence is introduced sufficient to support a finding that the witness has personal knowledge of the matter.",
      category: "witnesses",
      keyPoints: [
        "Witness must have firsthand knowledge",
        "Cannot testify to matters they only heard about from others",
        "Foundation must be laid showing basis of knowledge"
      ],
      example: "A witness can testify about a car accident they saw, but not about what happened before they arrived at the scene."
    },
    {
      number: "Rule 701",
      title: "Opinion Testimony by Lay Witnesses",
      description: "If a witness is not testifying as an expert, testimony in the form of an opinion is limited to one that is: (a) rationally based on the witness's perception; (b) helpful to clearly understanding the witness's testimony or determining a fact in issue; and (c) not based on scientific, technical, or other specialized knowledge.",
      category: "witnesses",
      keyPoints: [
        "Must be based on personal perception",
        "Must help the factfinder understand testimony",
        "Cannot require specialized knowledge (expert territory)"
      ],
      example: "A witness can testify that a driver 'seemed drunk' based on observations of slurred speech and unsteady gait, but cannot give an opinion about blood alcohol content."
    },
    {
      number: "Rule 702",
      title: "Testimony by Expert Witnesses",
      description: "A witness who is qualified as an expert by knowledge, skill, experience, training, or education may testify in the form of an opinion or otherwise if: (a) the expert's scientific, technical, or other specialized knowledge will help the trier of fact; (b) the testimony is based on sufficient facts or data; (c) the testimony is the product of reliable principles and methods; and (d) the expert has reliably applied the principles and methods to the facts of the case.",
      category: "witnesses",
      keyPoints: [
        "Expert must be qualified in relevant field",
        "Testimony must be helpful to factfinder",
        "Methods must be reliable and properly applied",
        "Subject to Daubert/Frye standards depending on jurisdiction"
      ],
      example: "A forensic accountant can testify about complex financial transactions and give opinions about whether they indicate fraud based on professional standards."
    },
    {
      number: "Rule 801",
      title: "Definitions (Hearsay)",
      description: "'Hearsay' means a statement that: (1) the declarant does not make while testifying at the current trial or hearing; and (2) a party offers in evidence to prove the truth of the matter asserted in the statement.",
      category: "hearsay",
      keyPoints: [
        "Out-of-court statement",
        "Offered for the truth of the matter asserted",
        "Both elements required for hearsay"
      ],
      example: "Witness testifies, 'John told me the light was red.' If offered to prove the light was red, it's hearsay. If offered to prove John was able to speak, it's not hearsay."
    },
    {
      number: "Rule 802",
      title: "The Rule Against Hearsay",
      description: "Hearsay is not admissible unless any of the following provides otherwise: a federal statute; these rules; or other rules prescribed by the Supreme Court.",
      category: "hearsay",
      keyPoints: [
        "General prohibition against hearsay",
        "Subject to numerous exceptions",
        "Fundamental rule of evidence law"
      ],
      example: "A witness cannot testify about what a non-testifying witness said they observed at the scene of an accident to prove how the accident occurred."
    },
    {
      number: "Rule 803",
      title: "Exceptions to the Rule Against Hearsay",
      description: "The following are not excluded by the rule against hearsay, regardless of whether the declarant is available as a witness.",
      category: "hearsay",
      keyPoints: [
        "Applies whether declarant is available or not",
        "Based on circumstantial guarantees of trustworthiness",
        "Includes present sense impressions, excited utterances, business records, etc."
      ],
      example: "A statement made while perceiving an event ('The car is running a red light!') is admissible as a present sense impression exception to hearsay."
    },
    {
      number: "Rule 901",
      title: "Authenticating or Identifying Evidence",
      description: "To satisfy the requirement of authenticating or identifying an item of evidence, the proponent must produce evidence sufficient to support a finding that the item is what the proponent claims it is.",
      category: "authentication",
      keyPoints: [
        "Low threshold - sufficient to support a finding",
        "Various methods of authentication available",
        "Goes to admissibility, not weight of evidence"
      ],
      example: "A photograph can be authenticated by testimony from the person who took it confirming it fairly and accurately depicts the scene."
    },
    {
      number: "Rule 1002",
      title: "Requirement of the Original",
      description: "An original writing, recording, or photograph is required in order to prove its content unless these rules or a federal statute provides otherwise.",
      category: "authentication",
      keyPoints: [
        "Best evidence rule",
        "Original preferred over copies to prove content",
        "Subject to several exceptions"
      ],
      example: "To prove the terms of a written contract, the original document must be produced unless an exception applies."
    }
  ];
  
  // Hearsay exceptions
  const hearsayExceptions = [
    {
      rule: "803(1)",
      name: "Present Sense Impression",
      description: "A statement describing or explaining an event or condition, made while or immediately after the declarant perceived it.",
      example: "A witness saying 'Look at that car speeding!' while watching a vehicle drive by."
    },
    {
      rule: "803(2)",
      name: "Excited Utterance",
      description: "A statement relating to a startling event or condition, made while the declarant was under the stress of excitement that it caused.",
      example: "A bystander shouting 'He has a gun!' immediately after witnessing an armed robbery."
    },
    {
      rule: "803(3)",
      name: "Then-Existing Mental, Emotional, or Physical Condition",
      description: "A statement of the declarant's then-existing state of mind (such as motive, intent, or plan) or emotional, sensory, or physical condition (such as mental feeling, pain, or bodily health).",
      example: "A person saying 'I'm afraid of heights' before declining to climb a ladder."
    },
    {
      rule: "803(4)",
      name: "Statement Made for Medical Diagnosis or Treatment",
      description: "A statement that: (A) is made for — and is reasonably pertinent to — medical diagnosis or treatment; and (B) describes medical history; past or present symptoms or sensations; their inception; or their general cause.",
      example: "A patient telling a doctor 'I have sharp pain in my lower right abdomen that started yesterday.'"
    },
    {
      rule: "803(5)",
      name: "Recorded Recollection",
      description: "A record that: (A) is on a matter the witness once knew about but now cannot recall well enough to testify fully and accurately; (B) was made or adopted by the witness when the matter was fresh in the witness's memory; and (C) accurately reflects the witness's knowledge.",
      example: "A witness referring to notes they made immediately after an accident, when they can no longer independently recall all details."
    },
    {
      rule: "803(6)",
      name: "Records of a Regularly Conducted Activity (Business Records)",
      description: "A record of an act, event, condition, opinion, or diagnosis if: (A) made at or near the time by someone with knowledge; (B) kept in the course of a regularly conducted activity; and (C) making the record was a regular practice of that activity.",
      example: "Company invoices, medical records, or inventory logs kept in the normal course of business."
    },
    {
      rule: "803(8)",
      name: "Public Records",
      description: "A record or statement of a public office if: (A) it sets out the office's activities, matters observed under a legal duty to report, or factual findings from a legally authorized investigation; and (B) the opponent does not show lack of trustworthiness.",
      example: "Police reports, weather bureau records, or agency findings of fact."
    },
    {
      rule: "804(b)(1)",
      name: "Former Testimony",
      description: "Testimony that: (A) was given as a witness at a trial, hearing, or lawful deposition; and (B) is now offered against a party who had an opportunity and similar motive to develop it by direct, cross-, or redirect examination.",
      example: "Deposition testimony from a witness who has since died, offered against the same party who cross-examined the witness at the deposition."
    },
    {
      rule: "804(b)(2)",
      name: "Dying Declaration",
      description: "A statement made by a declarant while believing that their death was imminent, concerning the cause or circumstances of what the declarant believed to be impending death.",
      example: "A victim of a shooting telling a paramedic who shot them, while believing they are about to die."
    },
    {
      rule: "804(b)(3)",
      name: "Statement Against Interest",
      description: "A statement that a reasonable person in the declarant's position would have made only if the person believed it to be true because it was so contrary to the declarant's proprietary or pecuniary interest or had so great a tendency to expose the declarant to civil or criminal liability.",
      example: "A person admitting they committed a crime or owe someone money when there's no benefit to making such a statement."
    }
  ];
  
  // Authentication methods
  const authenticationMethods = [
    {
      method: "Testimony of Witness with Knowledge",
      description: "Testimony that an item is what it is claimed to be, from a witness with knowledge.",
      example: "A photographer testifies that a photograph accurately depicts the scene as they observed it."
    },
    {
      method: "Nonexpert Opinion About Handwriting",
      description: "A non-expert's opinion that handwriting is genuine, based on familiarity with it that was not acquired for the current litigation.",
      example: "A spouse identifying their partner's handwriting on a note based on years of seeing their writing."
    },
    {
      method: "Comparison by an Expert Witness or the Trier of Fact",
      description: "A comparison with an authenticated specimen by an expert witness or the trier of fact.",
      example: "A handwriting expert comparing a questioned document with known samples of a person's handwriting."
    },
    {
      method: "Distinctive Characteristics and the Like",
      description: "The appearance, contents, substance, internal patterns, or other distinctive characteristics, taken in conjunction with circumstances.",
      example: "A letter on company letterhead containing information only a company executive would know."
    },
    {
      method: "Opinion About a Voice",
      description: "An opinion identifying a person's voice—whether heard firsthand or through mechanical or electronic transmission or recording—based on hearing the voice at any time under circumstances that connect it with the alleged speaker.",
      example: "A receptionist identifying a caller's voice after speaking with them regularly over the phone for years."
    },
    {
      method: "Evidence About a Telephone Conversation",
      description: "Evidence that a call was made to the number assigned at the time to a particular person if circumstances show that the call was made to that person.",
      example: "Evidence that a call was made to a business's published number, combined with evidence that the person who answered identified the business."
    },
    {
      method: "Public Records",
      description: "Evidence that a document was recorded or filed in a public office as authorized by law or a purported public record or statement is from the office where items of this kind are kept.",
      example: "A certified copy of a deed from the county recorder's office."
    },
    {
      method: "Ancient Documents or Data Compilations",
      description: "Evidence that a document or data compilation, in any form, is in a condition that creates no suspicion about its authenticity, was in a place where it would likely be if authentic, and is at least 20 years old when offered.",
      example: "A 30-year-old property boundary map found in county archives."
    },
    {
      method: "Chain of Custody",
      description: "Evidence describing a process or system and showing that it produces an accurate result.",
      example: "Testimony establishing who handled physical evidence from collection through analysis, showing it wasn't tampered with."
    }
  ];
  
  // Filter content based on search term
  const filterContent = (content) => {
    if (!searchTerm) return content;
    
    const searchLower = searchTerm.toLowerCase();
    
    return content.filter(item => 
      (item.number && item.number.toLowerCase().includes(searchLower)) ||
      (item.title && item.title.toLowerCase().includes(searchLower)) ||
      (item.description && item.description.toLowerCase().includes(searchLower)) ||
      (item.example && item.example.toLowerCase().includes(searchLower)) ||
      (item.rule && item.rule.toLowerCase().includes(searchLower)) ||
      (item.name && item.name.toLowerCase().includes(searchLower)) ||
      (item.method && item.method.toLowerCase().includes(searchLower))
    );
  };
  
  const filteredRules = filterContent(evidenceRules);
  const filteredHearsayExceptions = filterContent(hearsayExceptions);
  const filteredAuthenticationMethods = filterContent(authenticationMethods);
  
  // Get rules by category for tabs
  const getRulesByCategory = (category) => {
    return filteredRules.filter(rule => rule.category === category);
  };
  
  return (
    <Box sx={{ pb: 4 }} className="printable-content">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Evidence Rules Guide
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Essential Federal Rules of Evidence and their practical application.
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
          placeholder="Search rules, exceptions, or examples..."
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
            <Tab label="Relevance" />
            <Tab label="Witnesses & Experts" />
            <Tab label="Hearsay" />
            <Tab label="Authentication" />
          </Tabs>
        </Box>
        
        <Box sx={{ p: 3 }}>
          {/* Relevance Tab */}
          {tabValue === 0 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Relevance Rules
              </Typography>
              <Typography variant="body1" paragraph>
                Relevance is the foundation of admissibility. Evidence must first be relevant to be admissible, though relevant evidence may still be excluded for other reasons.
              </Typography>
              
              {getRulesByCategory('relevance').length > 0 ? (
                getRulesByCategory('relevance').map((rule, index) => (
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
                        <RuleIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="subtitle1">{rule.number}: {rule.title}</Typography>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography variant="body1" paragraph>
                        {rule.description}
                      </Typography>
                      
                      <Typography variant="subtitle2" gutterBottom>
                        Key Points:
                      </Typography>
                      <List dense>
                        {rule.keyPoints.map((point, idx) => (
                          <ListItem key={idx} sx={{ py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckCircleIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={point} />
                          </ListItem>
                        ))}
                      </List>
                      
                      <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                        Example:
                      </Typography>
                      <Box sx={{ 
                        p: 1.5, 
                        bgcolor: theme.palette.grey[50], 
                        borderRadius: 1,
                        borderLeft: `4px solid ${theme.palette.primary.main}`,
                      }}>
                        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                          <FormatQuoteIcon sx={{ mr: 1, color: theme.palette.primary.main, fontSize: 18 }} />
                          {rule.example}
                        </Typography>
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No matching relevance rules found.
                </Typography>
              )}
            </Box>
          )}
          
          {/* Witnesses Tab */}
          {tabValue === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Witness & Expert Testimony Rules
              </Typography>
              <Typography variant="body1" paragraph>
                These rules govern who can testify, what they can testify about, and the distinction between lay and expert witness testimony.
              </Typography>
              
              {getRulesByCategory('witnesses').length > 0 ? (
                getRulesByCategory('witnesses').map((rule, index) => (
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
                        <RuleIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="subtitle1">{rule.number}: {rule.title}</Typography>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography variant="body1" paragraph>
                        {rule.description}
                      </Typography>
                      
                      <Typography variant="subtitle2" gutterBottom>
                        Key Points:
                      </Typography>
                      <List dense>
                        {rule.keyPoints.map((point, idx) => (
                          <ListItem key={idx} sx={{ py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckCircleIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={point} />
                          </ListItem>
                        ))}
                      </List>
                      
                      <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                        Example:
                      </Typography>
                      <Box sx={{ 
                        p: 1.5, 
                        bgcolor: theme.palette.grey[50], 
                        borderRadius: 1,
                        borderLeft: `4px solid ${theme.palette.primary.main}`,
                      }}>
                        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                          <FormatQuoteIcon sx={{ mr: 1, color: theme.palette.primary.main, fontSize: 18 }} />
                          {rule.example}
                        </Typography>
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No matching witness rules found.
                </Typography>
              )}
            </Box>
          )}
          
          {/* Hearsay Tab */}
          {tabValue === 2 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Hearsay Rules
              </Typography>
              <Typography variant="body1" paragraph>
                Hearsay is an out-of-court statement offered to prove the truth of the matter asserted. While hearsay is generally inadmissible, there are numerous exceptions.
              </Typography>
              
              {getRulesByCategory('hearsay').length > 0 ? (
                getRulesByCategory('hearsay').map((rule, index) => (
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
                        <RuleIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="subtitle1">{rule.number}: {rule.title}</Typography>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography variant="body1" paragraph>
                        {rule.description}
                      </Typography>
                      
                      <Typography variant="subtitle2" gutterBottom>
                        Key Points:
                      </Typography>
                      <List dense>
                        {rule.keyPoints.map((point, idx) => (
                          <ListItem key={idx} sx={{ py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckCircleIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={point} />
                          </ListItem>
                        ))}
                      </List>
                      
                      <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                        Example:
                      </Typography>
                      <Box sx={{ 
                        p: 1.5, 
                        bgcolor: theme.palette.grey[50], 
                        borderRadius: 1,
                        borderLeft: `4px solid ${theme.palette.primary.main}`,
                      }}>
                        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                          <FormatQuoteIcon sx={{ mr: 1, color: theme.palette.primary.main, fontSize: 18 }} />
                          {rule.example}
                        </Typography>
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No matching hearsay rules found.
                </Typography>
              )}
            </Box>
          )}
          
          {/* Authentication Tab */}
          {tabValue === 3 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Authentication Rules
              </Typography>
              <Typography variant="body1" paragraph>
                Authentication rules govern how to establish that evidence is what it purports to be. This is a condition precedent to admissibility.
              </Typography>
              
              {getRulesByCategory('authentication').length > 0 ? (
                getRulesByCategory('authentication').map((rule, index) => (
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
                        <RuleIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="subtitle1">{rule.number}: {rule.title}</Typography>
                      </Box>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography variant="body1" paragraph>
                        {rule.description}
                      </Typography>
                      
                      <Typography variant="subtitle2" gutterBottom>
                        Key Points:
                      </Typography>
                      <List dense>
                        {rule.keyPoints.map((point, idx) => (
                          <ListItem key={idx} sx={{ py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 36 }}>
                              <CheckCircleIcon color="primary" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary={point} />
                          </ListItem>
                        ))}
                      </List>
                      
                      <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                        Example:
                      </Typography>
                      <Box sx={{ 
                        p: 1.5, 
                        bgcolor: theme.palette.grey[50], 
                        borderRadius: 1,
                        borderLeft: `4px solid ${theme.palette.primary.main}`,
                      }}>
                        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                          <FormatQuoteIcon sx={{ mr: 1, color: theme.palette.primary.main, fontSize: 18 }} />
                          {rule.example}
                        </Typography>
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No matching authentication rules found.
                </Typography>
              )}
            </Box>
          )}
        </Box>
      </Paper>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 2,
              border: `1px solid ${theme.palette.divider}`,
              mb: { xs: 3, md: 0 },
            }}
          >
            <Typography variant="h6" gutterBottom>
              Hearsay Exceptions
            </Typography>
            
            {filteredHearsayExceptions.length > 0 ? (
              filteredHearsayExceptions.map((exception, index) => (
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
                      <BlockIcon color="secondary" sx={{ mr: 1 }} />
                      <Typography variant="subtitle1">{exception.rule}: {exception.name}</Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" paragraph>
                      {exception.description}
                    </Typography>
                    
                    <Typography variant="subtitle2" gutterBottom>
                      Example:
                    </Typography>
                    <Box sx={{ 
                      p: 1.5, 
                      bgcolor: theme.palette.grey[50], 
                      borderRadius: 1,
                      borderLeft: `4px solid ${theme.palette.secondary.main}`,
                    }}>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                        <FormatQuoteIcon sx={{ mr: 1, color: theme.palette.secondary.main, fontSize: 18 }} />
                        {exception.example}
                      </Typography>
                    </Box>
                  </AccordionDetails>
                </Accordion>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                No matching hearsay exceptions found.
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
                      AI Evidence Assistant
                    </Typography>
                    <Typography variant="body1" paragraph>
                      CaseBuddy's AI can help you identify potential evidentiary issues, suggest admissibility arguments, and prepare for opposing counsel's objections.
                    </Typography>
                    <Button 
                      variant="contained" 
                      color="secondary"
                      sx={{ color: 'white' }}
                    >
                      Try AI Evidence Analysis
                    </Button>
                  </Box>
                </Box>
              </Card>
            </Box>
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
              Authentication Methods
            </Typography>
            
            {filteredAuthenticationMethods.length > 0 ? (
              filteredAuthenticationMethods.map((method, index) => (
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
                      <FingerprintIcon color="info" sx={{ mr: 1 }} />
                      <Typography variant="subtitle1">{method.method}</Typography>
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body1" paragraph>
                      {method.description}
                    </Typography>
                    
                    <Typography variant="subtitle2" gutterBottom>
                      Example:
                    </Typography>
                    <Box sx={{ 
                      p: 1.5, 
                      bgcolor: theme.palette.grey[50], 
                      borderRadius: 1,
                      borderLeft: `4px solid ${theme.palette.info.main}`,
                    }}>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                        <FormatQuoteIcon sx={{ mr: 1, color: theme.palette.info.main, fontSize: 18 }} />
                        {method.example}
                      </Typography>
                    </Box>
                  </AccordionDetails>
                </Accordion>
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                No matching authentication methods found.
              </Typography>
            )}
            
            <Box sx={{ mt: 3 }}>
              <Card
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  bgcolor: theme.palette.grey[100],
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                  <FactCheckIcon sx={{ fontSize: 24, mr: 2, color: theme.palette.text.secondary }} />
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Evidence Admissibility Checklist
                    </Typography>
                    <List dense disablePadding>
                      <ListItem sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircleIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Is the evidence relevant? (Rules 401-402)" 
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                      <ListItem sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircleIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Is it more probative than prejudicial? (Rule 403)" 
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                      <ListItem sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircleIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Is it authenticated? (Rule 901)" 
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                      <ListItem sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircleIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="If hearsay, does an exception apply? (Rules 801-807)" 
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                      <ListItem sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircleIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Does it comply with the best evidence rule? (Rules 1001-1008)" 
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                      <ListItem sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircleIcon fontSize="small" color="success" />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Is it privileged or otherwise protected? (Rules 501-502)" 
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItem>
                    </List>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<DownloadIcon />}
                      sx={{ mt: 1 }}
                      fullWidth
                    >
                      Download Full Checklist
                    </Button>
                  </Box>
                </Box>
              </Card>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EvidenceRules;