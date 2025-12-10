# YouTube Upload Agent

Automated YouTube video upload agent with AI-powered SEO optimization.

## 🚀 Features

- **Google OAuth Integration** - Secure authentication with YouTube API
- **Automated SEO Generation**:
  - SEO-optimized titles (60-70 characters)
  - Keyword-rich descriptions
  - Relevant hashtags
  - Video tags
  - Thumbnail generation prompts
- **Video Upload Options**:
  - Upload video files (up to 500MB)
  - Import from video links
- **Category Support**: Tech, Vlog, Shorts, Gaming, Tutorial
- **Multi-language Support**: English, Spanish, French, German, Japanese, Korean, Chinese, Hindi, Arabic
- **Monetization Toggle**
- **Scheduled Publishing**

## 🌐 Live Demo

**Production URL**: https://agentic-0a66c462.vercel.app

## 📋 Setup Instructions

### Prerequisites

1. Google Cloud Project with YouTube Data API v3 enabled
2. OAuth 2.0 credentials (Client ID and Secret)
3. Vercel account for deployment

### Environment Variables

Create a `.env` file with:

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
NEXTAUTH_URL=https://agentic-0a66c462.vercel.app
NEXTAUTH_SECRET=your_nextauth_secret
OPENAI_API_KEY=your_openai_api_key
```

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable YouTube Data API v3
4. Create OAuth 2.0 credentials:
   - Application type: Web application
   - Authorized redirect URIs: `https://agentic-0a66c462.vercel.app/api/auth/callback`
5. Copy Client ID and Client Secret to `.env`

### Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

### Production Deployment

```bash
npm run build
vercel deploy --prod
```

## 🎯 Usage

1. **Sign In**: Click "Sign in with Google" to authenticate
2. **Upload Video**: Choose file upload or video link
3. **Configure**:
   - Select category (tech, vlog, shorts, gaming, tutorial)
   - Choose language
   - Enable/disable monetization
   - Optional: Schedule publish time
4. **Upload**: Click "Upload to YouTube"
5. **View Summary**: Get generated SEO content and video URL

## 📊 SEO Optimization

The agent automatically generates:

### Titles (60-70 chars)
- Category-specific
- Click-worthy
- SEO-optimized

### Descriptions
- Keyword-rich
- Formatted with timestamps
- Call-to-action
- Social links placeholder
- Hashtags

### Tags
- Category keywords
- Trending terms
- Language tags
- Year tags

### Hashtags
- 5-8 relevant hashtags
- Category-specific
- Trending tags

### Thumbnail Prompts
- Category-optimized
- Professional descriptions
- Ready for AI image generation

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **APIs**:
  - Google YouTube Data API v3
  - Google OAuth 2.0
- **Deployment**: Vercel

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── google/route.ts      # OAuth initiation
│   │   │   └── callback/route.ts    # OAuth callback
│   │   └── upload/route.ts          # Video upload & SEO
│   ├── layout.tsx
│   ├── page.tsx                      # Main UI
│   └── globals.css
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🔒 Security

- HttpOnly cookies for token storage
- Server-side authentication
- Secure OAuth flow
- Environment variable protection

## 📝 License

MIT

---

**Powered by AI • Optimized for YouTube SEO • Automated Upload Agent**
