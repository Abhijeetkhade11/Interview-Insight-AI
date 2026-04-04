# 🎙️ Interview Insight AI
> **Transform your Resume into a Mock Interview Experience.**

Interview Insight AI is a high-performance, multi-page platform designed to bridge the gap between application and offer. Using advanced LLMs and Real-time Voice AI, it analyzes your resume against job descriptions to generate custom interview plans and provides an immersive voice-practice environment.

---

## ✨ Key Features

- **🚀 AI Resume Analyzer**: Instantly generates a technical interview plan based on your resume and a target job description.
- **🗣️ Vapi Voice Practice**: An immersive, low-latency AI voice call environment for real-time mock interviews.
- **📊 Performance Dashboard**: Track your scan history, match scores, and skill gaps in a sleek glassmorphic UI.
- **🛣️ Preparation Roadmap**: A day-by-day study plan specifically tailored to the technical gaps identified.
- **📄 Professional Resume Generate**: Generate a proper resume for the user.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Framer Motion, Sass (SCSS), Lucide Icons |
| **Backend** | Node.js, Express, MongoDB, Mongoose |
| **AI Engine** | Vapi SDK (Voice), OpenAI (LLM), Google Generative AI |
| **Styling** | Cyberpunk Slate Design System (Custom CSS/Sass) |

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- Vapi.ai Account (Public Key & Assistant ID)
- OpenAI API Key

### 2. Backend Setup
```bash
cd Backend
npm install
# Create a .env file with:
# PORT=3000
# MONGODB_URI=your_mongodb_uri
# GEMINI_API_KEY=your_key
npm run dev
```

### 3. Frontend Setup
```bash
cd Frontend
npm install
# Create a .env file with:
# VITE_VAPI_PUBLIC_KEY=your_public_key
# VITE_VAPI_ASSISTANT_ID=your_assistant_id
npm run dev
```

---

## 🎨 Design Philosophy: "Cyberpunk Slate"
The application uses a custom-built design system characterized by:
- **Glassmorphism**: Translucent panels with subtle backdrop-blur.
- **Vibrant Accents**: High-contrast blue/cyan highlights against deep slate backgrounds.
- **Micro-animations**: Smooth Framer Motion transitions for every interaction.

---

## 📞 Vapi Integration Note
For the Voice Practice room to function, ensure your Vapi Assistant is configured with:
- **Model**: `gpt-4o-mini`
- **First Message**: "Hi there! I'm your AI recruiter. Ready to start the interview?"
- **Provider**: Connect your OpenAI API Key in the Vapi Dashboard.

---

## 🤝 Contributing
Built with ❤️ for candidates everywhere. Feel free to fork, star, and submit PRs!
