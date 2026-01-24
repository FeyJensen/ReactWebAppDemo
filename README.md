# React Web App Demo

A React single-page application demonstrating authentication, routing, and a photo gallery with search functionality.

<img width="553" height="399" alt="Screenshot 2026-01-23 at 9 14 43 PM" src="https://github.com/user-attachments/assets/6906c6f9-2ff5-4734-9a31-ce171e735c9a" />
<img width="1101" height="569" alt="Screenshot 2026-01-23 at 9 14 55 PM" src="https://github.com/user-attachments/assets/d7b53ca8-c325-40b7-9fe1-e34e8b12616a" />

## Features

- **Phone Authentication** - Login page with phone number verification (+254712345678)
- **Protected Routes** - Access control preventing unauthorized access to pages
- **Photo Gallery** - Responsive grid layout displaying photos from local JSON data
- **Search Functionality** - Real-time filtering of photos as you type
- **Details Page** - View individual photo details with metadata
- **Hover Effects** - Interactive UI with smooth transitions

## Tech Stack

- **React 19.2.0** - UI library with hooks
- **React Router DOM 7.12.0** - Client-side routing
- **Vite 7.2.4** - Fast development server and build tool
- **Jest** - Unit testing framework
- **React Testing Library** - Component testing utilities

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/FeyJensen/ReactWebAppDemo.git
cd ReactWebAppDemo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode

## Usage

### Login

Use the following credentials to access the app:
- **Phone Number**: +254712345678

### Testing

Run the test suite to verify login functionality:
```bash
npm test
```

The test suite includes:
- Component rendering tests
- Valid/invalid login verification
- Error message display
- Navigation after successful authentication

## Project Structure

```
ReactWebAppDemo/
├── src/
│   ├── pages/
│   │   ├── App.jsx           # Main app with router configuration
│   │   ├── LoginPage.jsx     # Login page component
│   │   ├── Home.jsx          # Home page with gallery
│   │   └── DetailsPage.jsx   # Photo details page
│   ├── components/
│   │   ├── PhoneAuth.jsx     # Phone authentication form
│   │   ├── Gallery.jsx       # Photo gallery grid
│   │   └── SearchBar.jsx     # Search input component
│   ├── data/
│   │   └── photos.json       # Static photo data
│   ├── main.jsx              # App entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── babel.config.json         # Babel configuration for Jest
├── jest.config.js            # Jest configuration
├── jest.setup.js             # Jest setup file
├── vite.config.js            # Vite configuration
└── package.json              # Dependencies and scripts
```

## License

This project is open source and available under the MIT License.

## Author

**Fey Jensen**
- GitHub: [@FeyJensen](https://github.com/FeyJensen)
