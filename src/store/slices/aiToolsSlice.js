import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

// Async thunk for analyzing a document
export const analyzeDocument = createAsyncThunk(
  'aiTools/analyzeDocument',
  async (documentData, { rejectWithValue }) => {
    try {
      // In a real app, this would call an AI service API
      // For now, we'll simulate an analysis result
      return {
        id: uuidv4(),
        documentId: documentData.id,
        documentName: documentData.name,
        summary: `This is an AI-generated summary of ${documentData.name}. The document appears to be a ${documentData.type} that discusses key legal matters related to the case.`,
        keyPoints: [
          'First key point extracted from the document',
          'Second key point with important legal implications',
          'Third key point that could be useful for the case strategy',
          'Fourth key point highlighting potential weaknesses',
        ],
        entities: [
          { name: 'John Smith', type: 'PERSON', relevance: 'High' },
          { name: 'Acme Corporation', type: 'ORGANIZATION', relevance: 'Medium' },
          { name: 'January 15, 2025', type: 'DATE', relevance: 'High' },
        ],
        sentiment: {
          overall: 'neutral',
          confidence: 0.85,
          keySegments: [
            { text: 'Favorable segment...', sentiment: 'positive', confidence: 0.78 },
            { text: 'Concerning segment...', sentiment: 'negative', confidence: 0.92 },
          ]
        },
        legalConcepts: [
          'Negligence',
          'Duty of Care',
          'Breach of Contract',
          'Damages'
        ],
        suggestedActions: [
          'Depose John Smith as a key witness',
          'Request additional documentation from Acme Corporation',
          'Prepare counter-arguments for the negligence claim'
        ],
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for generating a case strategy
export const generateStrategy = createAsyncThunk(
  'aiTools/generateStrategy',
  async (caseId, { getState, rejectWithValue }) => {
    try {
      const state = getState();
      const caseItem = state.cases.items.find(c => c.id === caseId);
      
      if (!caseItem) {
        throw new Error('Case not found');
      }
      
      // In a real app, this would call an AI service API
      // For now, we'll simulate a strategy
      return {
        id: uuidv4(),
        caseId,
        caseName: caseItem.name,
        overview: `AI-generated strategy overview for ${caseItem.name}. This strategy is designed to maximize the chances of a favorable outcome based on the available evidence and legal precedents.`,
        strengthsAndWeaknesses: {
          strengths: [
            'Strong documentary evidence supporting our timeline',
            'Credible expert witnesses',
            'Precedent cases that support our legal theory'
          ],
          weaknesses: [
            'Potential credibility issues with one witness',
            'Gap in the evidence timeline',
            'Opposing counsel has experience with similar cases'
          ]
        },
        recommendedApproach: [
          'Focus on establishing the timeline through documentary evidence',
          'Emphasize expert testimony on key technical aspects',
          'Prepare thorough cross-examination of opposing witnesses',
          'Develop visual aids to simplify complex concepts for the jury'
        ],
        keyArgumentsToMake: [
          {
            title: 'Duty of Care Establishment',
            details: 'Demonstrate that the defendant had a clear duty of care through...',
            supportingEvidence: ['Document A', 'Testimony B', 'Precedent C']
          },
          {
            title: 'Breach of Duty',
            details: 'Show that the defendant breached their duty by...',
            supportingEvidence: ['Expert Report D', 'Document E', 'Witness F']
          },
          {
            title: 'Causation',
            details: 'Connect the breach directly to damages through...',
            supportingEvidence: ['Timeline G', 'Expert Testimony H', 'Document I']
          }
        ],
        anticipatedCounterarguments: [
          {
            argument: 'No duty existed in this specific context',
            response: 'Counter by showing industry standards and specific agreements that established the duty'
          },
          {
            argument: 'Actions were reasonable under the circumstances',
            response: 'Demonstrate that alternatives were available and industry best practices were ignored'
          },
          {
            argument: 'Damages were caused by other factors',
            response: 'Use timeline and expert testimony to eliminate alternative causes'
          }
        ],
        evidencePrioritization: [
          { evidenceId: '1', importance: 'Critical', usage: 'Establish timeline and duty' },
          { evidenceId: '2', importance: 'High', usage: 'Demonstrate breach of duty' },
          { evidenceId: '3', importance: 'Medium', usage: 'Support damages calculation' }
        ],
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Async thunk for simulating trial outcomes
export const simulateTrialOutcome = createAsyncThunk(
  'aiTools/simulateTrialOutcome',
  async (simulationData, { rejectWithValue }) => {
    try {
      // In a real app, this would call an AI service API
      // For now, we'll simulate an outcome analysis
      return {
        id: uuidv4(),
        caseId: simulationData.caseId,
        scenarioName: simulationData.name || 'Default Scenario',
        overallAssessment: `This AI simulation analyzes the likely outcome of ${simulationData.name || 'the case'} based on the current evidence, legal strategy, and historical data from similar cases.`,
        probabilityAssessment: {
          favorableOutcome: Math.random() * 0.4 + 0.3, // 30-70% probability
          settlementLikelihood: Math.random() * 0.3 + 0.5, // 50-80% probability
          trialLength: `${Math.floor(Math.random() * 10) + 5} days`,
        },
        keyFactors: [
          {
            factor: 'Strength of Documentary Evidence',
            impact: 'High Positive',
            details: 'The documentary evidence strongly supports our timeline and claims.'
          },
          {
            factor: 'Witness Credibility',
            impact: 'Moderate Concern',
            details: 'Some inconsistencies in witness statements could be exploited by opposing counsel.'
          },
          {
            factor: 'Legal Precedent',
            impact: 'Positive',
            details: 'Recent cases in this jurisdiction have ruled favorably on similar legal theories.'
          },
          {
            factor: 'Judge Assignment',
            impact: 'Neutral',
            details: 'The assigned judge has a balanced record in similar cases.'
          }
        ],
        sensitivityAnalysis: [
          {
            scenario: 'If key witness testimony is excluded',
            outcomeChange: 'Probability of favorable outcome decreases by 15%'
          },
          {
            scenario: 'If motion for summary judgment is granted',
            outcomeChange: 'Case resolves favorably without full trial'
          },
          {
            scenario: 'If settlement negotiations occur after discovery',
            outcomeChange: 'Settlement range likely between $X and $Y'
          }
        ],
        recommendedAdjustments: [
          'Strengthen witness preparation to address potential credibility issues',
          'Develop additional visual exhibits to clarify timeline',
          'Consider bringing in additional expert to address technical weakness',
          'Prepare more robust response to likely motion to exclude evidence'
        ],
        createdAt: new Date().toISOString()
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const aiToolsSlice = createSlice({
  name: 'aiTools',
  initialState: {
    documentAnalyses: [],
    caseStrategies: [],
    trialSimulations: [],
    loading: false,
    error: null,
  },
  reducers: {
    deleteDocumentAnalysis: (state, action) => {
      state.documentAnalyses = state.documentAnalyses.filter(
        analysis => analysis.id !== action.payload
      );
    },
    deleteCaseStrategy: (state, action) => {
      state.caseStrategies = state.caseStrategies.filter(
        strategy => strategy.id !== action.payload
      );
    },
    deleteTrialSimulation: (state, action) => {
      state.trialSimulations = state.trialSimulations.filter(
        simulation => simulation.id !== action.payload
      );
    },
    updateDocumentAnalysisNotes: (state, action) => {
      const { id, notes } = action.payload;
      const analysis = state.documentAnalyses.find(a => a.id === id);
      if (analysis) {
        analysis.userNotes = notes;
        analysis.updatedAt = new Date().toISOString();
      }
    },
    updateCaseStrategyNotes: (state, action) => {
      const { id, notes } = action.payload;
      const strategy = state.caseStrategies.find(s => s.id === id);
      if (strategy) {
        strategy.userNotes = notes;
        strategy.updatedAt = new Date().toISOString();
      }
    },
    updateTrialSimulationNotes: (state, action) => {
      const { id, notes } = action.payload;
      const simulation = state.trialSimulations.find(s => s.id === id);
      if (simulation) {
        simulation.userNotes = notes;
        simulation.updatedAt = new Date().toISOString();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(analyzeDocument.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(analyzeDocument.fulfilled, (state, action) => {
        state.loading = false;
        state.documentAnalyses.push(action.payload);
      })
      .addCase(analyzeDocument.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(generateStrategy.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateStrategy.fulfilled, (state, action) => {
        state.loading = false;
        state.caseStrategies.push(action.payload);
      })
      .addCase(generateStrategy.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(simulateTrialOutcome.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(simulateTrialOutcome.fulfilled, (state, action) => {
        state.loading = false;
        state.trialSimulations.push(action.payload);
      })
      .addCase(simulateTrialOutcome.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  deleteDocumentAnalysis,
  deleteCaseStrategy,
  deleteTrialSimulation,
  updateDocumentAnalysisNotes,
  updateCaseStrategyNotes,
  updateTrialSimulationNotes
} = aiToolsSlice.actions;

// Selectors
export const selectDocumentAnalyses = (state) => state.aiTools.documentAnalyses;
export const selectDocumentAnalysisByDocumentId = (state, documentId) => 
  state.aiTools.documentAnalyses.find(analysis => analysis.documentId === documentId);
export const selectCaseStrategies = (state) => state.aiTools.caseStrategies;
export const selectCaseStrategyByCaseId = (state, caseId) => 
  state.aiTools.caseStrategies.find(strategy => strategy.caseId === caseId);
export const selectTrialSimulations = (state) => state.aiTools.trialSimulations;
export const selectTrialSimulationsByCaseId = (state, caseId) => 
  state.aiTools.trialSimulations.filter(simulation => simulation.caseId === caseId);

export default aiToolsSlice.reducer;