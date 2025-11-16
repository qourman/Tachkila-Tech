# Tachkila Tech

A digital platform empowering artisans in Southern Morocco to transform traditional crafts into digital designs using AI. This platform bridges heritage and innovation by enabling craftspeople and youth in Southern Morocco to preserve the artistic identity of the Sahara while embracing digital inclusion and entrepreneurship.

## 🌟 Features

- **AI-Powered Design Transformation**: Upload images of traditional crafts and transform them into modern digital designs using DALL-E 3
- **Learning Platform**: Access video tutorials on Canva, Figma, Photoshop, and more, from beginner to advanced levels
- **Community Gallery**: Share and discover digital designs created by artisans across Southern Morocco
- **Interactive Chatbot**: Get guidance and support from an AI assistant specialized in Moroccan Sahara heritage
- **User Dashboard**: Track your learning progress, completed courses, and design creations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd tachkila-tech
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

   You can copy the example file:
   ```bash
   # Create .env file with the following content:
   echo "VITE_OPENAI_API_KEY=your_openai_api_key_here" > .env
   ```
   
   **Important**: Replace `your_openai_api_key_here` with your actual OpenAI API key. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys).

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS)
- **Routing**: React Router v6
- **State Management**: React Context API
- **AI Integration**: OpenAI API (GPT-4, DALL-E 3, GPT-4 Vision)
- **Styling**: Tailwind CSS

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
├── contexts/      # React context providers (Auth, Subscription)
├── hooks/         # Custom React hooks
├── lib/           # Utility functions and services (OpenAI integration)
├── pages/         # Page components
└── assets/        # Static assets (images, etc.)
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following variables:

- `VITE_OPENAI_API_KEY`: Your OpenAI API key (required for AI features)

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with love for preserving Moroccan Sahara heritage
- Powered by OpenAI's cutting-edge AI models
- UI components from [shadcn/ui](https://ui.shadcn.com/)

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Note**: This is a demo/open-source version of the Tachkila Tech platform. For production use, ensure proper security measures, API rate limiting, and user authentication are implemented.
