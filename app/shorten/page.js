"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Link2, Copy, ExternalLink, Loader2, Sparkles, Ribbon } from 'lucide-react'
import Ribbons from '@/components/ribbon'
const Page = () => {
  const [shorturl, setshorturl] = useState("")
  const [url, seturl] = useState("")
  const [generated, setgenerated] = useState("")
  const [docs, setdocs] = useState([])
  const [copied, setCopied] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const generate = async () => {
    try {
      if (url === "" || shorturl === "") {
        return alert("please enter the fields")
      }
      setIsGenerating(true)
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: url, shorturl: shorturl })
      })
      const result = await res.json()
      if (result.success) {
        setgenerated(`${process.env.NEXT_PUBLIC_HOST || "/"}/${shorturl}`)
        seturl("")
        setshorturl("")
        alert(result.message)
        // Refresh the list
        fetchEntries()
      } else {
        alert(result.message || "Something went wrong")
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsGenerating(false)
    }
  }

  const fetchEntries = async () => {
    try {
      const res = await fetch("/api/entries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })
      const result = await res.json()

      console.log(result)
      if (result.success) {
        setdocs(result.data);
      }
    } catch (error) {
      console.error("Failed to fetch links", error);
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchEntries()
  }, [])

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100 p-4 md:p-8">
    
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-3xl mb-4 shadow-2xl shadow-violet-500/30">
            <Link2 className="w-10 h-10 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent mb-3">
            URL Shortener
          </h1>
          <p className="text-gray-600 text-lg">
            Transform long links into short, shareable URLs ✨
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-violet-500/10 p-6 md:p-10 mb-8 border border-white/50">
          <div className="space-y-5">
            {/* URL Input */}
            <div>
              <label htmlFor="url" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <span className="w-2 h-2 bg-violet-500 rounded-full"></span>
                Original URL
              </label>
              <input
                id="url"
                type="text"
                value={url}
                placeholder="https://example.com/your-very-long-url-here"
                onChange={e => { seturl(e.target.value) }}
                className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all text-gray-700 placeholder:text-gray-400"
              />
            </div>

            {/* Short URL Input */}
            <div>
              <label htmlFor="shorturl" className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                Custom Short Link
              </label>
              <div className="flex items-stretch gap-0 overflow-hidden rounded-xl border-2 border-gray-200 focus-within:ring-2 focus-within:ring-violet-500 focus-within:border-violet-500 transition-all">
                <span className="px-4 py-4 bg-gradient-to-r from-gray-50 to-gray-100 text-gray-600 text-sm font-medium whitespace-nowrap flex items-center border-r border-gray-200">
                  {process.env.NEXT_PUBLIC_HOST?.replace(/^https?:\/\//, '') || "short.link"}/
                </span>
                <input
                  id="shorturl"
                  type="text"
                  value={shorturl}
                  placeholder="my-custom-link"
                  onChange={e => setshorturl(e.target.value)}
                  className="flex-1 px-4 py-4 outline-none text-gray-700 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={generate}
              disabled={isGenerating}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Generate Short Link
                </span>
              )}
            </button>

            {/* Generated Link Display */}
            {generated && (
              <div className="mt-6 p-5 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl animate-in fade-in slide-in-from-top-3 duration-500">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-sm font-bold text-green-800">
                    Success! Your link is ready 🎉
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-white p-4 rounded-xl border border-green-200 shadow-sm">
                  <code className="flex-1 text-violet-600 font-mono text-sm md:text-base font-semibold break-all">
                    {generated}
                  </code>
                  <button
                    onClick={() => copyToClipboard(generated)}
                    className="p-2.5 hover:bg-green-50 rounded-lg transition-colors flex-shrink-0"
                    title="Copy to clipboard"
                  >
                    <Copy className={`w-5 h-5 ${copied ? 'text-green-600' : 'text-gray-600'}`} />
                  </button>
                  <Link
                    href={generated}
                    target="_blank"
                    className="p-2.5 hover:bg-green-50 rounded-lg transition-colors flex-shrink-0"
                    title="Open link"
                  >
                    <ExternalLink className="w-5 h-5 text-gray-600" />
                  </Link>
                </div>
                {copied && (
                  <p className="text-xs text-green-600 mt-2 font-semibold animate-in fade-in duration-200">
                    ✓ Copied to clipboard!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Links List */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-violet-500/10 p-6 md:p-10 border border-white/50">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-xl flex items-center justify-center">
              <Link2 className="w-5 h-5 text-violet-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Your Links
            </h2>
            {docs.length > 0 && (
              <span className="ml-auto px-3 py-1 bg-violet-100 text-violet-700 text-sm font-bold rounded-full">
                {docs.length}
              </span>
            )}
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center gap-3 py-16">
              <Loader2 className="w-6 h-6 text-violet-500 animate-spin" />
              <span className="text-gray-500 font-medium">Loading your links...</span>
            </div>
          ) : docs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-2xl flex items-center justify-center mb-4">
                <Link2 className="w-10 h-10 text-violet-400" />
              </div>
              <p className="text-gray-700 font-semibold mb-1 text-lg">No links yet</p>
              <p className="text-sm text-gray-500">
                Create your first shortened link above to get started!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {docs.map((item, index) => (
                <div
                  key={index}
                  className="p-5 border-2 border-gray-200 rounded-2xl hover:border-violet-300 hover:bg-gradient-to-r hover:from-violet-50/50 hover:to-indigo-50/50 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-xl flex items-center justify-center group-hover:from-violet-200 group-hover:to-indigo-200 transition-all">
                      <Link2 className="w-5 h-5 text-violet-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="font-bold text-violet-600 font-mono text-sm md:text-base">
                          /{item.shorturl}
                        </span>
                        <button
                          onClick={() => copyToClipboard(`${process.env.NEXT_PUBLIC_HOST || "/"}/${item.shorturl}`)}
                          className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-white rounded-lg transition-all"
                          title="Copy link"
                        >
                          <Copy className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-500 break-all leading-relaxed">
                        {item.url}
                      </p>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 p-2.5 opacity-0 group-hover:opacity-100 hover:bg-white rounded-xl transition-all"
                      title="Visit original URL"
                    >
                      <ExternalLink className="w-5 h-5 text-gray-500" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Page
