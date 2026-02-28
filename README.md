# 🏥 99clinix

> A modern healthcare platform built with Next.js, empowering patients and healthcare providers with seamless digital experiences.

[![Next.js](https://img.shields.io/badge/Next.js-15.3.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3.1-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

## ✨ Features

- 🩺 **Appointment Booking** - Easy online appointment scheduling
- 👥 **Team Management** - Healthcare provider profiles and management
- 📝 **Patient Dashboard** - Comprehensive patient portal
- 💳 **Subscription Plans** - Flexible healthcare packages
- 📱 **Responsive Design** - Mobile-first approach
- 🔐 **Secure Authentication** - Firebase-powered auth system
- 📊 **Analytics Dashboard** - Real-time healthcare insights
- 🎨 **Modern UI/UX** - Built with Radix UI and Tailwind CSS

## 🚀 Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI Components
- **Database**: MongoDB
- **Authentication**: Firebase Auth
- **AI Integration**: Google Genkit
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts
- **Deployment**: Vercel/Firebase Hosting

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB database
- Firebase project

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Awresh/99clinix.git
   cd 99clinix
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your environment variables:
   - Firebase configuration
   - MongoDB connection string
   - Google AI API keys

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:9003](http://localhost:9003)

## 📁 Project Structure

```
99clinix/
├── src/
│   ├── app/                 # Next.js app router pages
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Base UI components
│   │   ├── sections/       # Page sections
│   │   └── layout/         # Layout components
│   ├── lib/                # Utilities and configurations
│   ├── hooks/              # Custom React hooks
│   └── ai/                 # AI integration with Genkit
├── public/                 # Static assets
└── tailwind.config.ts      # Tailwind configuration
```

## 🎯 Available Scripts

- `npm run dev` - Start development server on port 9003
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript checks
- `npm run genkit:dev` - Start Genkit AI development

## 🔧 Configuration

### Firebase Setup
1. Create a Firebase project
2. Enable Authentication and Firestore
3. Add your config to `.env.local`

### MongoDB Setup
1. Set up MongoDB Atlas or local instance
2. Add connection string to `.env.local`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨💻 Author

**Awresh** - [GitHub](https://github.com/Awresh)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Radix UI](https://www.radix-ui.com/) for accessible components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Firebase](https://firebase.google.com/) for backend services

---

<div align="center">
  <p>Made with ❤️ for better healthcare experiences</p>
</div>