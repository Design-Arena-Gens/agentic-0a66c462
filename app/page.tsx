'use client'

import { useState } from 'react'

type Category = 'tech' | 'vlog' | 'shorts' | 'gaming' | 'tutorial'

interface UploadResult {
  title: string
  description: string
  tags: string[]
  hashtags: string[]
  thumbnailPrompt: string
  scheduledTime?: string
  videoUrl?: string
}

export default function Home() {
  const [videoSource, setVideoSource] = useState<'file' | 'link'>('file')
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoLink, setVideoLink] = useState('')
  const [category, setCategory] = useState<Category>('tech')
  const [language, setLanguage] = useState('en')
  const [monetization, setMonetization] = useState(true)
  const [scheduleTime, setScheduleTime] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [result, setResult] = useState<UploadResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleAuth = async () => {
    try {
      window.location.href = '/api/auth/google'
    } catch (err) {
      setError('Authentication failed')
    }
  }

  const handleUpload = async () => {
    if (videoSource === 'file' && !videoFile) {
      setError('Please select a video file')
      return
    }
    if (videoSource === 'link' && !videoLink) {
      setError('Please provide a video link')
      return
    }

    setIsProcessing(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      if (videoSource === 'file' && videoFile) {
        formData.append('video', videoFile)
      } else {
        formData.append('videoLink', videoLink)
      }
      formData.append('category', category)
      formData.append('language', language)
      formData.append('monetization', monetization.toString())
      if (scheduleTime) {
        formData.append('scheduleTime', scheduleTime)
      }

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Upload failed')
      }

      const data = await response.json()
      setResult(data)
    } catch (err: any) {
      setError(err.message || 'An error occurred during upload')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="flex items-center justify-center mb-8">
            <svg className="w-12 h-12 text-red-600 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <h1 className="text-4xl font-bold text-gray-900">YouTube Upload Agent</h1>
          </div>

          <p className="text-center text-gray-600 mb-8">
            Automated video upload with AI-powered SEO optimization
          </p>

          {!isAuthenticated && (
            <div className="mb-8 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
              <p className="text-blue-900 mb-4 text-center">Connect your Google account to start uploading</p>
              <button
                onClick={handleAuth}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign in with Google
              </button>
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Video Source
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setVideoSource('file')}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
                    videoSource === 'file'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Upload File
                </button>
                <button
                  onClick={() => setVideoSource('link')}
                  className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
                    videoSource === 'link'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Video Link
                </button>
              </div>
            </div>

            {videoSource === 'file' ? (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Video File
                </label>
                <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-red-500 transition">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <svg className="w-12 h-12 mx-auto text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-gray-600">
                    {videoFile ? videoFile.name : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">MP4, MOV, AVI (max 500MB)</p>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Video Link
                </label>
                <input
                  type="url"
                  value={videoLink}
                  onChange={(e) => setVideoLink(e.target.value)}
                  placeholder="https://example.com/video.mp4"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
              >
                <option value="tech">Tech</option>
                <option value="vlog">Vlog</option>
                <option value="shorts">Shorts</option>
                <option value="gaming">Gaming</option>
                <option value="tutorial">Tutorial</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="ja">Japanese</option>
                <option value="ko">Korean</option>
                <option value="zh">Chinese</option>
                <option value="hi">Hindi</option>
                <option value="ar">Arabic</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <label className="text-sm font-semibold text-gray-700">
                Enable Monetization
              </label>
              <button
                onClick={() => setMonetization(!monetization)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                  monetization ? 'bg-green-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    monetization ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Schedule Time (Optional)
              </label>
              <input
                type="datetime-local"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                <p className="text-red-800 font-medium">{error}</p>
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={isProcessing}
              className="w-full bg-red-600 text-white py-4 px-6 rounded-lg hover:bg-red-700 transition font-bold text-lg disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing & Uploading...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  Upload to YouTube
                </>
              )}
            </button>
          </div>

          {result && (
            <div className="mt-8 p-6 bg-green-50 border-2 border-green-200 rounded-lg">
              <h2 className="text-2xl font-bold text-green-900 mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Upload Successful!
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Video Title:</h3>
                  <p className="text-gray-700 bg-white p-3 rounded">{result.title}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Description:</h3>
                  <p className="text-gray-700 bg-white p-3 rounded whitespace-pre-line">{result.description}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag, i) => (
                      <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Hashtags:</h3>
                  <p className="text-gray-700 bg-white p-3 rounded">{result.hashtags.join(' ')}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Thumbnail Prompt:</h3>
                  <p className="text-gray-700 bg-white p-3 rounded italic">{result.thumbnailPrompt}</p>
                </div>

                {result.scheduledTime && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Scheduled Publish:</h3>
                    <p className="text-gray-700 bg-white p-3 rounded">{result.scheduledTime}</p>
                  </div>
                )}

                {result.videoUrl && (
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">Video URL:</h3>
                    <a
                      href={result.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline bg-white p-3 rounded block"
                    >
                      {result.videoUrl}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>Powered by AI • Optimized for YouTube SEO • Automated Upload Agent</p>
        </div>
      </div>
    </main>
  )
}
