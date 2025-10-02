import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Async thunk for creating a new filing
export const createFiling = createAsyncThunk(
  'filings/createFiling',
  async (filingData, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return {
        id: uuidv4(),
        ...filingData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'draft',
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for generating a filing from template
export const generateFilingFromTemplate = createAsyncThunk(
  'filings/generateFromTemplate',
  async ({ templateId, caseId, customFields }, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const template = state.filings.templates.find(t => t.id === templateId);
      const caseItem = state.cases.items.find(c => c.id === caseId);
      
      if (!template) {
        throw new Error('Template not found');
      }
      
      if (!caseItem) {
        throw new Error('Case not found');
      }
      
      // In a real app, this would process the template with the case data
      // For now, we'll simulate a generated document
      let content = template.content;
      
      // Replace template variables with custom fields
      Object.entries(customFields || {}).forEach(([key, value]) => {
        content = content.replace(new RegExp(`{{${key}}}`, 'g'), value);
      });
      
      // Replace case-related variables
      content = content.replace(/{{case\.name}}/g, caseItem.name);
      content = content.replace(/{{case\.number}}/g, caseItem.caseNumber || '');
      content = content.replace(/{{case\.court}}/g, caseItem.court || '');
      content = content.replace(/{{current\.date}}/g, new Date().toLocaleDateString());
      
      return {
        id: uuidv4(),
        name: `${template.name} - ${caseItem.name}`,
        description: `Generated from ${template.name} template`,
        content,
        templateId,
        caseId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'draft',
        type: template.type,
        dueDate: null,
        tags: [...template.tags],
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const filingsSlice = createSlice({
  name: 'filings',
  initialState: {
    items: [],
    templates: [
      {
        id: '1',
        name: 'Motion to Dismiss',
        description: 'Standard motion to dismiss template',
        type: 'motion',
        tags: ['motion', 'dismissal'],
        content: `
IN THE [COURT NAME]
FOR [JURISDICTION]

[PLAINTIFF NAME],
                  Plaintiff,
v.                                                  Case No. {{case.number}}

[DEFENDANT NAME],
                  Defendant.

                  MOTION TO DISMISS

COMES NOW the Defendant, [DEFENDANT NAME], by and through undersigned counsel, and hereby moves this Honorable Court to dismiss the Complaint filed by Plaintiff, [PLAINTIFF NAME], pursuant to [LEGAL BASIS]. In support of this Motion, Defendant states as follows:

1. {{custom.reason1}}

2. {{custom.reason2}}

3. {{custom.reason3}}

WHEREFORE, for the foregoing reasons, Defendant respectfully requests that this Court dismiss the Complaint with prejudice.

Respectfully submitted,

Dated: {{current.date}}                  ______________________________
                                        [ATTORNEY NAME]
                                        [BAR NUMBER]
                                        [LAW FIRM]
                                        [ADDRESS]
                                        [PHONE]
                                        [EMAIL]
                                        Counsel for Defendant
        `
      },
      {
        id: '2',
        name: 'Discovery Request',
        description: 'Template for discovery requests',
        type: 'discovery',
        tags: ['discovery', 'request'],
        content: `
IN THE [COURT NAME]
FOR [JURISDICTION]

[PLAINTIFF NAME],
                  Plaintiff,
v.                                                  Case No. {{case.number}}

[DEFENDANT NAME],
                  Defendant.

                  REQUEST FOR PRODUCTION OF DOCUMENTS

COMES NOW the {{custom.requestingParty}}, by and through undersigned counsel, and pursuant to [LEGAL BASIS], hereby requests that {{custom.respondingParty}} produce the following documents and things for inspection and copying within [NUMBER] days:

1. {{custom.request1}}

2. {{custom.request2}}

3. {{custom.request3}}

4. {{custom.request4}}

5. {{custom.request5}}

Respectfully submitted,

Dated: {{current.date}}                  ______________________________
                                        [ATTORNEY NAME]
                                        [BAR NUMBER]
                                        [LAW FIRM]
                                        [ADDRESS]
                                        [PHONE]
                                        [EMAIL]
                                        Counsel for {{custom.requestingParty}}
        `
      },
      {
        id: '3',
        name: 'Complaint',
        description: 'Initial complaint filing template',
        type: 'complaint',
        tags: ['complaint', 'initial'],
        content: `
IN THE [COURT NAME]
FOR [JURISDICTION]

[PLAINTIFF NAME],
                  Plaintiff,
v.                                                  Case No. [TO BE ASSIGNED]

[DEFENDANT NAME],
                  Defendant.

                  COMPLAINT

COMES NOW the Plaintiff, [PLAINTIFF NAME], by and through undersigned counsel, and for their Complaint against Defendant, [DEFENDANT NAME], states as follows:

PARTIES, JURISDICTION, AND VENUE

1. {{custom.plaintiff}}

2. {{custom.defendant}}

3. {{custom.jurisdiction}}

4. {{custom.venue}}

FACTUAL ALLEGATIONS

5. {{custom.facts1}}

6. {{custom.facts2}}

7. {{custom.facts3}}

COUNT I: {{custom.count1Name}}

8. Plaintiff incorporates by reference the allegations contained in paragraphs 1 through 7 as if fully set forth herein.

9. {{custom.count1Allegation1}}

10. {{custom.count1Allegation2}}

11. {{custom.count1Allegation3}}

WHEREFORE, Plaintiff demands judgment against Defendant for damages, costs, and such other relief as this Court deems just and proper.

Respectfully submitted,

Dated: {{current.date}}                  ______________________________
                                        [ATTORNEY NAME]
                                        [BAR NUMBER]
                                        [LAW FIRM]
                                        [ADDRESS]
                                        [PHONE]
                                        [EMAIL]
                                        Counsel for Plaintiff
        `
      },
      {
        id: '4',
        name: 'Motion for Summary Judgment',
        description: 'Template for summary judgment motions',
        type: 'motion',
        tags: ['motion', 'summary judgment'],
        content: `
IN THE [COURT NAME]
FOR [JURISDICTION]

[PLAINTIFF NAME],
                  Plaintiff,
v.                                                  Case No. {{case.number}}

[DEFENDANT NAME],
                  Defendant.

                  MOTION FOR SUMMARY JUDGMENT

COMES NOW the {{custom.movingParty}}, by and through undersigned counsel, and pursuant to [LEGAL BASIS], hereby moves this Honorable Court for summary judgment on {{custom.claimsForSJ}}. In support of this Motion, {{custom.movingParty}} states as follows:

1. {{custom.undisputedFact1}}

2. {{custom.undisputedFact2}}

3. {{custom.undisputedFact3}}

4. {{custom.legalArgument1}}

5. {{custom.legalArgument2}}

WHEREFORE, for the foregoing reasons, {{custom.movingParty}} respectfully requests that this Court grant summary judgment in favor of {{custom.movingParty}} on {{custom.claimsForSJ}}.

Respectfully submitted,

Dated: {{current.date}}                  ______________________________
                                        [ATTORNEY NAME]
                                        [BAR NUMBER]
                                        [LAW FIRM]
                                        [ADDRESS]
                                        [PHONE]
                                        [EMAIL]
                                        Counsel for {{custom.movingParty}}
        `
      },
      {
        id: '5',
        name: 'Subpoena',
        description: 'Template for subpoenas',
        type: 'subpoena',
        tags: ['subpoena', 'witness'],
        content: `
IN THE [COURT NAME]
FOR [JURISDICTION]

[PLAINTIFF NAME],
                  Plaintiff,
v.                                                  Case No. {{case.number}}

[DEFENDANT NAME],
                  Defendant.

                  SUBPOENA {{custom.subpoenaType}}

TO: {{custom.recipientName}}
    {{custom.recipientAddress}}

YOU ARE COMMANDED to {{custom.commandType}} at the date, time, and place set forth below:

Date: {{custom.date}}
Time: {{custom.time}}
Place: {{custom.place}}

YOU MUST {{custom.requirements}}

This subpoena is issued on behalf of {{custom.issuingParty}}.

Dated: {{current.date}}                  ______________________________
                                        [ATTORNEY NAME]
                                        [BAR NUMBER]
                                        [LAW FIRM]
                                        [ADDRESS]
                                        [PHONE]
                                        [EMAIL]
                                        Counsel for {{custom.issuingParty}}
        `
      }
    ],
    deadlines: [],
    loading: false,
    error: null,
  },
  reducers: {
    updateFiling: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.items.findIndex(item => item.id === id);
      if (index !== -1) {
        state.items[index] = { 
          ...state.items[index], 
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
    },
    deleteFiling: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    addTemplate: (state, action) => {
      state.templates.push({
        id: uuidv4(),
        ...action.payload,
        createdAt: new Date().toISOString()
      });
    },
    updateTemplate: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.templates.findIndex(item => item.id === id);
      if (index !== -1) {
        state.templates[index] = { 
          ...state.templates[index], 
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
    },
    deleteTemplate: (state, action) => {
      state.templates = state.templates.filter(item => item.id !== action.payload);
    },
    addDeadline: (state, action) => {
      state.deadlines.push({
        id: uuidv4(),
        ...action.payload,
        createdAt: new Date().toISOString()
      });
      
      // Sort deadlines by date
      state.deadlines.sort((a, b) => new Date(a.date) - new Date(b.date));
    },
    updateDeadline: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.deadlines.findIndex(item => item.id === id);
      if (index !== -1) {
        state.deadlines[index] = { 
          ...state.deadlines[index], 
          ...updates,
          updatedAt: new Date().toISOString()
        };
        
        // Re-sort if date was updated
        if (updates.date) {
          state.deadlines.sort((a, b) => new Date(a.date) - new Date(b.date));
        }
      }
    },
    deleteDeadline: (state, action) => {
      state.deadlines = state.deadlines.filter(item => item.id !== action.payload);
    },
    markDeadlineComplete: (state, action) => {
      const deadline = state.deadlines.find(item => item.id === action.payload);
      if (deadline) {
        deadline.completed = true;
        deadline.completedAt = new Date().toISOString();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createFiling.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createFiling.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createFiling.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(generateFilingFromTemplate.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateFilingFromTemplate.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(generateFilingFromTemplate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  updateFiling, 
  deleteFiling,
  addTemplate,
  updateTemplate,
  deleteTemplate,
  addDeadline,
  updateDeadline,
  deleteDeadline,
  markDeadlineComplete
} = filingsSlice.actions;

// Selectors
export const selectAllFilings = (state) => state.filings.items;
export const selectFilingById = (state, filingId) => 
  state.filings.items.find(item => item.id === filingId);
export const selectFilingsByCaseId = (state, caseId) => 
  state.filings.items.filter(item => item.caseId === caseId);
export const selectAllTemplates = (state) => state.filings.templates;
export const selectTemplateById = (state, templateId) => 
  state.filings.templates.find(item => item.id === templateId);
export const selectTemplatesByType = (state, type) => 
  state.filings.templates.filter(item => item.type === type);
export const selectAllDeadlines = (state) => state.filings.deadlines;
export const selectUpcomingDeadlines = (state) => 
  state.filings.deadlines
    .filter(item => !item.completed && new Date(item.date) > new Date())
    .sort((a, b) => new Date(a.date) - new Date(b.date));
export const selectDeadlinesByCaseId = (state, caseId) => 
  state.filings.deadlines.filter(item => item.caseId === caseId);

export default filingsSlice.reducer;