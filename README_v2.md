# Cognito v2.0 - AI-Powered Note Taking Application

Cognito v2.0 is a modern, AI-native note-taking application that combines the simplicity of traditional note apps with powerful AI assistance. It features a revolutionary "Quick Capture" system that lets you save ideas from anywhere with a simple keyboard shortcut.

## 🚀 What's New in v2.0

### Core Features
- **Quick Capture (Ctrl+B)**: Capture selected text from any application instantly
- **AI-Powered Refinement**: Transform raw notes into polished content with AI suggestions
- **Unified Interface**: All your notes, projects, and AI tools in one place
- **Smart Organization**: Automatic inbox for quick captures, with easy project organization
- **Template System**: Reusable prompt templates for power users

### Technical Improvements
- **New Database Schema**: Flexible note system with support for rich content
- **Port 5555**: Application now runs on port 5555 for consistency
- **Windows Autostart**: Optional automatic startup with Windows
- **Modern Design System**: Clean, minimalist UI with dark mode support

## 📋 Prerequisites

- Node.js 20+ installed
- Windows 10/11 (for Quick Capture feature)
- PowerShell (included with Windows)

## 🔧 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Database**
   ```bash
   npx prisma db push
   ```

3. **Start the Application**
   ```bash
   npm run dev
   ```
   
   The application will be available at: `http://localhost:5555`

## ⚡ Quick Capture Setup

The Quick Capture feature allows you to save selected text from any application using `Ctrl+B`.

### Manual Start
1. Start the main application: `run.bat`
2. In a separate window, run: `start-quick-capture.bat`
3. Select any text in any application
4. Press `Ctrl+B` to capture it to Cognito

### Automatic Start with Windows

To have Cognito and Quick Capture start automatically when Windows starts:

1. Run `setup-autostart.bat` as Administrator
2. Follow the on-screen instructions
3. Restart your computer (or run `autostart-cognito.vbs` to test immediately)

**To Remove Autostart:**
- Delete the shortcut from: `%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\Cognito.lnk`

## 🎯 How to Use

### Basic Note Taking
1. Open Cognito at `http://localhost:5555`
2. Click "New Note" in the sidebar
3. Start typing - your note is automatically saved
4. Organize notes into projects by dragging and dropping

### Quick Capture Workflow
1. Select text anywhere on your computer
2. Press `Ctrl+B`
3. The text is instantly saved to your Inbox
4. Open Cognito to refine and organize your captures

### AI Refinement
1. Open a note with captured content
2. Click the "Refine" button in the toolbar
3. Choose from AI-powered suggestions:
   - Summarize
   - Fix grammar
   - Expand ideas
   - Convert to different formats

### Template System (Power Users)
1. Create reusable prompt templates
2. Use variables like `{{topic}}` or `{{context}}`
3. Apply templates to notes for consistent AI interactions
4. Version control your prompts

## 📁 Project Structure

```
cognito/
├── src/
│   ├── app/                    # Next.js pages and API routes
│   │   ├── api/
│   │   │   ├── quick-capture/  # Quick Capture API endpoint
│   │   │   ├── prompts/        # Note management
│   │   │   └── projects/       # Project management
│   │   └── ...
│   ├── components/             # React components
│   └── services/               # Business logic
├── prisma/
│   └── schema.prisma          # Database schema (v2.0)
├── docs/                       # Project documentation
├── run.bat                     # Start main application
├── quick-capture.ps1          # Quick Capture PowerShell script
├── start-quick-capture.bat    # Quick Capture launcher
├── autostart-cognito.vbs      # Windows autostart script
└── setup-autostart.bat        # Autostart setup utility
```

## 🎨 Design System

Cognito v2.0 features a modern, minimalist design:

- **Colors**: Calm blue accent (#3B82F6) with full dark mode support
- **Typography**: Inter font family for maximum readability
- **Layout**: Three-panel interface (Sidebar, Notes, Editor)
- **Icons**: Lucide React for consistent, modern icons

## 🔐 Database Schema

The v2.0 schema introduces:
- **Note**: Flexible content storage (replaces "Prompt")
- **PromptTemplate**: Reusable AI prompt templates
- **NoteType**: Distinguish between regular notes and templates
- **Rich Content**: JSON-based content for future rich text support

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server on port 5555
- `npm run build` - Build for production
- `npm start` - Start production server
- `npx prisma studio` - Open database GUI

### Environment Variables

Create a `.env` file:
```
DATABASE_URL="file:./prisma/dev.db"
```

## 🐛 Troubleshooting

### Quick Capture Not Working
1. Ensure Cognito is running on port 5555
2. Check if another app is using `Ctrl+B`
3. Run PowerShell as Administrator
4. Check Windows Firewall settings

### Port Already in Use
If port 5555 is taken, edit `package.json`:
```json
"dev": "set PORT=YOUR_PORT && next dev --turbopack"
```
Also update the port in `quick-capture.ps1`.

### Database Issues
Reset the database:
```bash
npx prisma db push --force-reset
```

## 📚 Documentation

Full documentation is available in the `docs/` folder:
- `USER_PERSONAS.md` - Target user profiles
- `COMPETITOR_ANALYSIS.md` - Market positioning
- `DESIGN_SYSTEM.md` - Visual design guidelines
- `WIREFRAMES.md` - UI/UX flows
- `ARCHITECTURE.md` - Technical architecture
- `DATABASE_SCHEMA.md` - Database design
- `Cognito_v2.0_Project_Blueprint.md` - Complete project overview

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

Private project - All rights reserved

## 🎉 Credits

Built with:
- Next.js 15
- React 19
- Prisma
- TypeScript
- Tailwind CSS
- Lucide Icons

---

**Enjoy using Cognito v2.0!** 🚀

For questions or issues, please refer to the documentation in the `docs/` folder.