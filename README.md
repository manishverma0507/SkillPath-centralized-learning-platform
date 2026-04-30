# SkillPath

A comprehensive learning management platform built with modern web technologies to help users learn, track progress, and compete on a global leaderboard.

## 🌟 Features

### Core Features
- **Dashboard** - Central hub with progress tracking, stats, and recent activity
- **Quizzes** - Interactive quiz system with scoring and progress tracking
- **Tests** - Comprehensive testing module with timer functionality
- **Roadmaps** - Personalized learning paths with interactive steps
- **Certificates** - Achievement certificates with preview and statistics
- **Chat** - Real-time chat functionality with message history
- **Leaderboard** - Global ranking system to compete with other users
- **Settings** - User preferences and theme customization

### Authentication
- User login and signup functionality
- Secure session management
- Protected dashboard routes

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14+
- **Language**: TypeScript
- **Styling**: Tailwind CSS with PostCSS
- **UI Components**: Shadcn/ui components library
- **State Management**: React hooks
- **Theme Support**: Light/Dark mode with theme provider

### Key Dependencies
- React 18+
- Next.js
- Tailwind CSS
- Shadcn/ui
- TypeScript

## 📁 Project Structure

```
SkillPath/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   ├── login/                   # Login page
│   ├── signup/                  # Signup page
│   └── dashboard/               # Protected dashboard routes
│       ├── layout.tsx
│       ├── page.tsx
│       ├── certificates/        # Certificates module
│       ├── chat/                # Chat module
│       ├── leaderboard/         # Leaderboard module
│       ├── quizzes/             # Quizzes module
│       ├── roadmaps/            # Roadmaps module
│       ├── settings/            # Settings module
│       └── tests/               # Tests module
├── components/                  # Reusable React components
│   ├── auth/                    # Authentication components
│   ├── dashboard/               # Dashboard-related components
│   ├── certificates/            # Certificate components
│   ├── chat/                    # Chat components
│   ├── leaderboard/             # Leaderboard components
│   ├── quiz/                    # Quiz components
│   ├── roadmap/                 # Roadmap components
│   ├── settings/                # Settings components
│   ├── test/                    # Test components
│   ├── theme-provider.tsx       # Theme provider component
│   └── ui/                      # Shadcn/ui components
├── hooks/                       # Custom React hooks
│   ├── use-mobile.ts           # Mobile detection hook
│   └── use-toast.ts            # Toast notification hook
├── lib/                         # Utility functions
│   └── utils.ts                # General utilities
├── public/                      # Static assets
├── styles/                      # Global styles
├── package.json                 # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── next.config.mjs             # Next.js configuration
├── postcss.config.mjs          # PostCSS configuration
└── components.json             # Component configuration

```

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ or higher
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SkillPath
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory with required variables:
   ```bash
   NEXT_PUBLIC_API_URL=your_api_url
   # Add other environment variables as needed
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The application will be available at `http://localhost:3000`

## 🚀 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint

# TypeScript type checking
npm run type-check
```

## 📱 Key Components

### Authentication
- **LoginForm** - User login interface
- **SignupForm** - User registration interface

### Dashboard
- **ProgressCard** - Display learning progress
- **StatsCard** - Show statistics
- **RecentActivity** - List recent user activities
- **Sidebar** - Navigation sidebar

### Quiz Module
- **QuizCard** - Quiz listing and preview
- **QuizQuestion** - Quiz question renderer
- **QuizResults** - Quiz results display

### Test Module
- **TestCard** - Test listing
- **TestQuestion** - Test question display
- **TestResults** - Results summary
- **TestTimer** - Countdown timer

### Roadmap Module
- **RoadmapCard** - Roadmap preview
- **RoadmapStep** - Learning step display
- **CreateRoadmapModal** - Create new roadmap

### Certificates
- **CertificateCard** - Certificate preview
- **CertificatePreview** - Full certificate view
- **CertificateStats** - Certificate statistics

### Chat
- **ChatMessage** - Message display
- **ChatInput** - Message input field
- **ChatHistory** - Chat conversation history
- **SuggestedQuestions** - Quick question suggestions

### Leaderboard
- **LeaderboardCard** - User rank card
- **TopPerformers** - Top users display
- **LeaderboardStats** - Statistics overview

## 🎨 Theming

The project supports light and dark themes with a theme provider component that integrates with Tailwind CSS. Users can toggle themes from the settings page.

### Theme Toggle
Located in `components/settings/theme-toggle.tsx`

## 📚 UI Components

The project uses Shadcn/ui component library which includes:
- Buttons, Input fields, Dialogs
- Cards, Tabs, Accordion
- Forms, Dropdowns, Navigation menus
- Tables, Charts, Progress bars
- And many more...

All components are fully customizable and styled with Tailwind CSS.

## 🔐 Security Considerations

- Environment variables stored in `.env.local` (excluded from git)
- Protected routes in the dashboard
- Secure session management for authentication
- HTTPS recommended for production deployment

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel automatically detects Next.js and configures the build
4. Deploy with a single click

### Other Platforms
- **Docker**: Create a Dockerfile for containerized deployment
- **Traditional Hosting**: Build the project and use Node.js to run the server

## 📝 Development Guidelines

### Code Structure
- Keep components small and focused
- Use TypeScript for type safety
- Follow React best practices
- Use hooks for state management
- Organize components by feature

### File Naming
- Components: PascalCase (e.g., `UserProfile.tsx`)
- Hooks: camelCase with `use` prefix (e.g., `useUserData.ts`)
- Utility files: camelCase (e.g., `formatDate.ts`)

### Styling
- Use Tailwind CSS utility classes
- Avoid inline styles
- Follow the existing color scheme
- Use CSS modules only when necessary

## 🤝 Contributing

1. Create a feature branch from `develop`
2. Make your changes
3. Test thoroughly
4. Submit a pull request
5. Wait for code review

## 📄 License

[Add your license information here]

## 📞 Support

For issues and questions, please open an issue on the repository or contact the development team.

## 🗺 Roadmap

- [ ] Backend API integration
- [ ] Real-time notifications
- [ ] Advanced analytics
- [ ] Mobile application
- [ ] AI-powered personalization
- [ ] Social features
- [ ] Payment integration

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- UI Components from [Shadcn/ui](https://ui.shadcn.com/)

---

**Last Updated**: May 2026
**Version**: 1.0.0
