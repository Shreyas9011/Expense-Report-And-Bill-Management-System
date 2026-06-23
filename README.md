    # Expense Report & Bill Management System

A comprehensive React application for expense report approval and bill management. This system allows users to create expense reports, upload bills and receipts, add comments, track status changes, and manage bill previews with detailed features.

## Features

- **Expense Report Management**: Create, view, and manage expense reports with detailed information.
- **Bill Management**:
  - Upload bill images and PDF documents.
  - View bill previews with zoom and rotation controls.
  - Download bills and receipts.
  - Remove uploaded files.
- **Bill Preview**: Dedicated preview screen for bills with:
  - File upload interface.
  - Image zoom in/out (25% increments).
  - Image rotation (90-degree increments).
  - PDF preview support.
  - Full-screen mode.
  - Previous/Next navigation.
- **Commenting System**: Add and view comments on bills.
- **Status Tracking**: Track the status of each bill.
- **UI Components**:
  - Custom Tabs component with responsive design.
  - Badge component for status indicators.
  - Button component with loading and disabled states.
- **File Handling**:
  - Validates file types (JPG, JPEG, PNG, PDF).
  - Converts files to base64 for storage.
  - Provides download functionality.

## Tech Stack

- **Framework**: React 18+
- **Build Tool**: Vite
- **Language**: JavaScript
- **Styling**: CSS
- **Icon Library**: Lucide React (via SVG paths)

## Folder Structure

```
my-expense-app/
├── src/
│   ├── components/
│   │   ├── ui/         # Reusable UI components (Button, Tabs, Badge)
│   │   ├── BillPreview.jsx  # Bill preview modal component
│   │   └── ...
│   ├── context/
│   │   └── ExpenseContext.jsx  # Global state management
│   ├── pages/
│   │   ├── BillPreview.jsx  # Main page component
│   │   └── ...
│   ├── styles/
│   │   └── global.css   # Global styles and variables
│   ├── utils/
│   │   └── fileReader.js  # File handling utilities
│   ├── App.jsx          # Root application component
│   ├── main.jsx         # Entry point
│   └── index.html       # HTML template
├── README.md
└── package.json
```

## Installation

1. Clone the repository (if applicable).
2. Navigate to the project directory:
   ```bash
   cd my-expense-app
   ```
3. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

## Usage

To run the application in development mode:

```bash
npm run dev
# or
yarn dev
```

The application will be accessible at `http://localhost:5173` (or the port specified by Vite).

## Components Overview

### `BillPreview.jsx`

This component provides a comprehensive view for a single bill with the following features:

- **Tabs**: Toggle between "Details" and "Comments" views.
- **Preview Pane**: Displays either an image or PDF preview.
- **Toolbar**: Contains controls for:
  - Zoom in/out
  - Rotate image
  - Full-screen toggle
  - File upload
  - Download
  - Delete file
- **Comments Section**: List of comments with the ability to add new ones.

#### Usage Example

```jsx
<BillPreview 
  bills={report.bills} 
  currentIndex={currentIndex} 
  reportId={report.id} 
  onClose={handleClosePreview}
  onNavigate={handleNavigate}
/>
```

### `ExpenseContext.jsx`

Manages the global state for:
- Expense reports
- Bills and their statuses
- File uploads
- Comments

Key functions:
- `createReport()`
- `addBill()`
- `updateBillStatus()`
- `uploadBillFile()`
- `removeBillFile()`
- `addComment()`

## File Handling Utilities

### `fileReader.js`

Contains helper functions for file operations:

- `fileToBase64(file)`: Converts a file object to a base64 string.
- `validateFileType(file)`: Validates that the file is an allowed type (JPG, JPEG, PNG, PDF).

### Supported File Types

- Image files: `.jpg`, `.jpeg`, `.png`
- Document files: `.pdf`

## CSS Custom Properties

The application uses a purple-centric color palette with a modern, clean design:

```css
/* Purple Palette */
--purple-50: #f5f3ff;
--purple-100: #ede9fe;
--purple-400: #a78bfa;
--purple-600: #7c3aed;
--purple-700: #6d28d9;
--purple-800: #5b21b6;
--purple-900: #581c87;

/* Gray Palette */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-400: #9ca3af;
--gray-500: #6b7280;
--gray-600: #4b5563;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;

/* Status Colors */
--orange-100: #ffedd5;
--orange-600: #ea580c;
--green-100: #dcfce7;
--green-500: #22c55e;
--green-600: #16a34a;
--red-100: #fee2e2;
--red-400: #f87171;
--red-500: #ef4444;
--yellow-100: #fef9c3;
--yellow-600: #ca8a04;
```

## Custom Scrollbar

The application includes a custom scrollbar style for better visual appearance:

- Width: 6px
- Track background: `#f1f1f1`
- Thumb background: `#c4c4c4`
- Rounded corners: 3px

## Development

To run the development server:

```bash
npm run dev
```

### Available Scripts

- `dev`: Start development server
- `build`: Build the application for production
- `lint`: Run ESLint to check for code issues
- `preview`: Serve the production build locally

### Environment Variables

No environment variables are required for this application.

## Production

To build the application for production:

```bash
npm run build
```

The build output will be stored in the `dist/` directory.

To serve the production build locally:

```bash
npm run preview
```

## Troubleshooting

### Common Issues

1. **Component not rendering**:
   - Ensure the component is imported correctly in `src/App.jsx`.
   - Check that `ExpenseProvider` wraps the component tree in `main.jsx`.

2. **File upload fails**:
   - Verify the file type is supported (JPG, PNG, PDF).
   - Check browser console for any file reading errors.
   - Ensure the file size does not exceed browser limits.

3. **Styling issues**:
   - Clear browser cache if styles aren't applying.
   - Check that `global.css` is imported in `main.jsx`.

## License

This project is licensed under the terms of the MIT license.

## Acknowledgments

- Built with React and Vite
- CSS styling with custom properties
- SVG

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
