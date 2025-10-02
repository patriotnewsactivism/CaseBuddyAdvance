# CaseBuddy React

CaseBuddy is a comprehensive legal case management application designed to assist attorneys and defendants with trial preparation and trial management. It leverages AI to provide tactical advantages throughout the legal process, from evidence management to trial strategy simulation.

![CaseBuddy Dashboard](https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80)

## Features

### Evidence Management System
- Secure storage for all evidence types (documents, images, audio, video)
- Advanced tagging and search functionality
- Organized display of evidence items
- AI-powered evidence analysis

### AI Tactical Tools
- Document analysis and summarization
- Pattern recognition in evidence
- Chronology builder for case timelines
- Strategy simulator for testing arguments
- Trial outcome predictor

### Filings Assistant
- Motion drafting templates
- Document templates for common legal filings
- Filing deadlines tracker with notifications

### Legal Procedures Guide
- Deposition protocol with best practices
- Courtroom etiquette guidelines
- Evidence admissibility rules reference
- Cross-examination techniques

### Case Organization Tools
- Case timeline visualization
- Witness management system
- Task management and tracking
- Document tagging system

## Getting Started

### Prerequisites

- Node.js (v14.0.0 or later)
- npm (v6.0.0 or later)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/your-username/casebuddy-react.git
   cd casebuddy-react
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the application in your browser.

### Building for Production

To build the application for production:

```
npm run build
```

The build artifacts will be stored in the `build/` directory.

## Project Structure

```
casebuddy-react/
├── public/                  # Public assets
├── src/
│   ├── assets/              # Images, icons, and other static assets
│   │   ├── images/
│   │   ├── icons/
│   │   └── styles/
│   ├── components/          # Reusable components
│   │   ├── layout/          # Layout components (Header, Sidebar, etc.)
│   │   ├── evidence/        # Evidence-related components
│   │   ├── ai-tools/        # AI tools components
│   │   ├── filings/         # Filings-related components
│   │   ├── legal-guides/    # Legal guides components
│   │   ├── case-organization/ # Case organization components
│   │   └── common/          # Common UI components
│   ├── contexts/            # React contexts
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # Page components
│   │   ├── auth/            # Authentication pages
│   │   ├── cases/           # Case management pages
│   │   ├── evidence/        # Evidence management pages
│   │   ├── ai-tools/        # AI tools pages
│   │   ├── filings/         # Filings pages
│   │   ├── guides/          # Legal guides pages
│   │   ├── witnesses/       # Witness management pages
│   │   └── tasks/           # Task management pages
│   ├── services/            # API and service functions
│   ├── store/               # Redux store
│   │   ├── slices/          # Redux slices
│   │   └── index.js         # Store configuration
│   ├── utils/               # Utility functions
│   ├── App.js               # Main App component
│   └── index.js             # Entry point
├── .gitignore
├── package.json
├── README.md
└── netlify.toml             # Netlify configuration
```

## Technologies Used

- **React**: Frontend library for building user interfaces
- **Redux Toolkit**: State management
- **React Router**: Navigation and routing
- **Material-UI**: UI component library
- **Axios**: HTTP client for API requests
- **Chart.js**: Data visualization
- **React Beautiful DnD**: Drag and drop functionality
- **React PDF**: PDF document handling
- **Formik & Yup**: Form handling and validation
- **Date-fns**: Date manipulation
- **React Dropzone**: File upload functionality
- **React Quill**: Rich text editor
- **Tesseract.js**: OCR for document text extraction

## Deployment

This application is configured for deployment to Netlify. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Legal professionals who provided domain expertise
- Open source libraries and tools that made this project possible