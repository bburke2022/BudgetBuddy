# Budget Buddy 💰

A modern, professional budgeting dashboard application built with React. Track your expenses, set monthly budgets, and gain insights into your spending habits with a clean and intuitive interface.

## ✨ Features

### 📊 Dashboard
- **Real-time Financial Overview**: View your total balance, income, and expenses at a glance
- **Recent Transactions**: Quick access to your latest financial activities
- **Budget Progress**: Visual indicators showing spending against budget limits
- **Quick Stats**: Monthly transaction count, active budgets, average daily spending, and savings rate

### 💳 Transaction Management
- **Add Transactions**: Easily record income and expenses with detailed categorization
- **Search & Filter**: Find transactions by description, category, or type
- **Date Grouping**: Transactions organized by date for better clarity
- **Edit & Delete**: Full CRUD operations for managing your financial records

### 🎯 Budget Tracking
- **Category Budgets**: Set spending limits for different expense categories
- **Visual Progress Bars**: Color-coded indicators (green, yellow, red) based on spending levels
- **Real-time Updates**: Budgets automatically update as you add transactions
- **Budget Alerts**: Visual warnings when approaching or exceeding budget limits

### 📈 Reports & Analytics
- **Spending Trends**: Interactive charts showing expense patterns over time
- **Category Breakdown**: Pie charts visualizing spending distribution
- **Monthly Comparisons**: Track how your spending changes month-to-month
- **Export Data**: Download reports for external analysis

## 🎨 Design Features

- **Modern UI**: Clean, professional design with smooth animations
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices
- **Intuitive Navigation**: Easy-to-use sidebar with clear visual indicators
- **Color-Coded Data**: Quick visual understanding of income vs. expenses
- **Accessibility**: Built with user experience in mind for all age groups

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Recharts** - Data visualization
- **Lucide React** - Modern icon library
- **Framer Motion** - Animation library
- **date-fns** - Date utility library

## Project Structure

```
src/
├── components/
│   ├── layout/        # Layout components (Header, Sidebar, etc.)
│   ├── ui/            # Reusable UI components
│   └── transactions/  # Transaction-specific components
├── pages/             # Page components
├── context/           # React context for state management
├── utils/             # Utility functions
├── App.jsx            # Main app component
└── main.jsx           # Entry point
```

## Data Storage

This application uses browser's localStorage to persist data. All your financial data is stored locally on your device and is never sent to any server.

## License

MIT License - feel free to use this project for personal or commercial purposes.
