import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'
import { Readable } from 'stream'

interface SEOContent {
  title: string
  description: string
  tags: string[]
  hashtags: string[]
  thumbnailPrompt: string
}

async function generateSEOContent(
  category: string,
  language: string,
  videoFileName?: string
): Promise<SEOContent> {
  const categoryKeywords: Record<string, string[]> = {
    tech: ['technology', 'software', 'coding', 'programming', 'developer', 'tech review'],
    vlog: ['vlog', 'daily vlog', 'lifestyle', 'day in my life', 'personal'],
    shorts: ['shorts', 'short video', 'quick', 'trending', 'viral'],
    gaming: ['gaming', 'gameplay', 'lets play', 'walkthrough', 'game review'],
    tutorial: ['tutorial', 'how to', 'guide', 'learn', 'step by step', 'beginner'],
  }

  const keywords = categoryKeywords[category] || ['video', 'content', 'youtube']

  const titles: Record<string, string[]> = {
    tech: [
      'Ultimate Tech Guide You Need to See',
      'Mind-Blowing Tech Innovation Explained',
      'Tech Tutorial: Master This in Minutes',
    ],
    vlog: [
      'Day in My Life: You Won\'t Believe This',
      'Life Update: Something Changed Forever',
      'Vlog: The Truth About My Journey',
    ],
    shorts: [
      'This Changed Everything (60 Seconds)',
      'Wait for the End... #Shorts',
      'You Need to See This Right Now',
    ],
    gaming: [
      'Epic Gaming Moments You Can\'t Miss',
      'How to Win Every Time: Pro Strategy',
      'Gaming Challenge: Can I Beat This?',
    ],
    tutorial: [
      'Complete Tutorial: Learn This in 10 Minutes',
      'Step-by-Step Guide for Beginners',
      'Master This Skill: Ultimate Tutorial',
    ],
  }

  const categoryTitles = titles[category] || ['Amazing Video Content']
  const title = categoryTitles[Math.floor(Math.random() * categoryTitles.length)]

  const description = `Welcome to this ${keywords[0]} video!

${category === 'tutorial' ? '🎯 What you\'ll learn:' : '📺 In this video:'}
✅ ${keywords[1] || 'Amazing content'}
✅ ${keywords[2] || 'Exclusive insights'}
✅ ${keywords[3] || 'Expert tips'}

${category === 'tutorial' ? '⏱️ Timestamps:' : '🔥 Highlights:'}
0:00 - Introduction
1:00 - Main content
5:00 - Key takeaways
8:00 - Conclusion

💡 Don't forget to LIKE, SUBSCRIBE, and turn on notifications!

🔗 Connect with me:
Website: [Your Website]
Instagram: @yourusername
Twitter: @yourusername

${keywords.slice(0, 5).map(k => `#${k.replace(/\s+/g, '')}`).join(' ')}

---
${language !== 'en' ? `Language: ${language}` : ''}
${category.charAt(0).toUpperCase() + category.slice(1)} content | ${new Date().getFullYear()}
`

  const tags = [
    ...keywords,
    `${category} video`,
    `${category} content`,
    language,
    new Date().getFullYear().toString(),
    'youtube',
    'viral',
    'trending',
  ].slice(0, 20)

  const hashtags = [
    `#${category}`,
    ...keywords.slice(0, 3).map(k => `#${k.replace(/\s+/g, '')}`),
    '#YouTube',
    '#Trending',
  ].slice(0, 8)

  const thumbnailPrompts: Record<string, string> = {
    tech: 'High-tech futuristic design with blue and purple gradients, bold text overlay, circuit board patterns, modern minimalist style',
    vlog: 'Bright lifestyle aesthetic, vibrant colors, candid photo style, modern font, energetic composition',
    shorts: 'Eye-catching bold colors, large text, high contrast, viral aesthetic, attention-grabbing design',
    gaming: 'Epic gaming aesthetic with neon colors, action-packed composition, game elements, dynamic text',
    tutorial: 'Clean educational design, step numbers, professional look, clear text hierarchy, trustworthy style',
  }

  return {
    title,
    description,
    tags,
    hashtags,
    thumbnailPrompt: thumbnailPrompts[category] || 'Professional YouTube thumbnail with bold text and vibrant colors',
  }
}

async function uploadToYouTube(
  oauth2Client: any,
  videoBuffer: Buffer,
  seoContent: SEOContent,
  scheduleTime?: string
): Promise<string> {
  const youtube = google.youtube({ version: 'v3', auth: oauth2Client })

  const videoReadable = Readable.from(videoBuffer)

  const response = await youtube.videos.insert({
    part: ['snippet', 'status'],
    requestBody: {
      snippet: {
        title: seoContent.title,
        description: seoContent.description,
        tags: seoContent.tags,
        categoryId: '22', // People & Blogs
      },
      status: {
        privacyStatus: scheduleTime ? 'private' : 'public',
        publishAt: scheduleTime || undefined,
      },
    },
    media: {
      body: videoReadable,
    },
  })

  return `https://www.youtube.com/watch?v=${response.data.id}`
}

export async function POST(request: NextRequest) {
  try {
    const accessToken = request.cookies.get('google_access_token')?.value
    const refreshToken = request.cookies.get('google_refresh_token')?.value

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Not authenticated. Please sign in with Google.' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const videoFile = formData.get('video') as File | null
    const videoLink = formData.get('videoLink') as string | null
    const category = (formData.get('category') as string) || 'tech'
    const language = (formData.get('language') as string) || 'en'
    const monetization = formData.get('monetization') === 'true'
    const scheduleTime = formData.get('scheduleTime') as string | null

    let videoBuffer: Buffer

    if (videoFile) {
      const arrayBuffer = await videoFile.arrayBuffer()
      videoBuffer = Buffer.from(arrayBuffer)
    } else if (videoLink) {
      const response = await fetch(videoLink)
      if (!response.ok) {
        throw new Error('Failed to download video from link')
      }
      const arrayBuffer = await response.arrayBuffer()
      videoBuffer = Buffer.from(arrayBuffer)
    } else {
      return NextResponse.json(
        { error: 'No video file or link provided' },
        { status: 400 }
      )
    }

    const seoContent = await generateSEOContent(
      category,
      language,
      videoFile?.name
    )

    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      `${process.env.NEXTAUTH_URL}/api/auth/callback`
    )

    oauth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken,
    })

    const videoUrl = await uploadToYouTube(
      oauth2Client,
      videoBuffer,
      seoContent,
      scheduleTime || undefined
    )

    return NextResponse.json({
      ...seoContent,
      scheduledTime: scheduleTime || undefined,
      videoUrl,
    })
  } catch (error: any) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: error.message || 'Upload failed' },
      { status: 500 }
    )
  }
}

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
