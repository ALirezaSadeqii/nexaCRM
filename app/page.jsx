'use client'

import { useState } from 'react'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'
import { useRouter } from 'next/navigation'
import supabase from './config/supabaseClient'

function NexaLogo() {
  return (
    <div className="inline-flex items-center gap-2.5">
      <svg className="h-8 w-8 shadow-sm rounded-lg" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="login-nexa-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="55%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#4338CA" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#login-nexa-grad)" />
        <path
          d="M19 45V19.5C19 18.67 19.99 18.23 20.6 18.79L43.4 45.21C44.01 45.77 45 45.33 45 44.5V19"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="45" cy="19" r="4.5" fill="#DDD6FE" />
        <circle cx="19" cy="45" r="4.5" fill="#C4B5FD" />
      </svg>
      <span className="text-lg font-bold tracking-tight text-gray-900">
        Nexa<span className="text-[#6741A8]">CRM</span>
      </span>
    </div>
  )
}

function LoginIllustration() {
  return (
    <svg
      viewBox="0 0 640 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover select-none"
      aria-hidden="true"
    >
      {/* Background */}
      <rect width="640" height="720" fill="#A483E6" />

      {/* Subtle CRM & Support Line-Art Doodles */}
      <g stroke="#7B59C2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.58">
        {/* Top-left info speech bubble */}
        <path d="M120 40h84a10 10 0 0 1 10 10v54a10 10 0 0 1-10 10h-46l-16 16v-16h-22a10 10 0 0 1-10-10V50a10 10 0 0 1 10-10Z" />
        <circle cx="162" cy="64" r="2.2" fill="#7B59C2" />
        <path d="M162 74v18" strokeWidth="2.4" />

        {/* Top-center headset */}
        <path d="M294 74a34 34 0 0 1 68 0" />
        <rect x="284" y="68" width="14" height="24" rx="7" />
        <rect x="358" y="68" width="14" height="24" rx="7" />
        <path d="M365 92c0 16-12 22-26 22h-8" />
        <circle cx="328" cy="114" r="3" />

        {/* Top-right chat bubble */}
        <path d="M510 64c24 0 42 15 42 33 0 11-7 21-18 27l5 15-17-8c-4 1-8 1-12 1-24 0-42-15-42-35s18-33 42-33Z" />
        <circle cx="496" cy="97" r="4.5" />
        <circle cx="510" cy="97" r="4.5" />
        <circle cx="524" cy="97" r="4.5" />

        {/* 24h Globe (middle-left) */}
        <circle cx="128" cy="238" r="40" />
        <ellipse cx="128" cy="238" rx="18" ry="40" />
        <path d="M88 238h80M94 218h68M94 258h68" />
        <circle cx="162" cy="264" r="18" fill="#A483E6" />
        <text x="150" y="270" fill="#7B59C2" fontSize="14" fontWeight="600" stroke="none" fontFamily="Inter, sans-serif">
          24
        </text>

        {/* Contact Card / Mobile (middle-center-left) */}
        <rect x="234" y="168" width="60" height="92" rx="8" />
        <path d="M234 180h60M234 244h60M258 252h12" />
        <circle cx="264" cy="204" r="10" />
        <path d="M248 234c2-11 9-16 16-16s14 5 16 16" />

        {/* Laptop with call/deal icon (middle-center-right) */}
        <rect x="364" y="168" width="90" height="58" rx="6" />
        <path d="M352 226h114l-6 12H358l-6-12Z" />
        <path d="M401 186c-3 7 3 18 11 21l5-4 6 3-2 6c-7 2-19-4-24-13-4-7-5-14-1-17l6-1 3 6-4 3Z" />

        {/* Question mark + hand (middle-right) */}
        <path d="M510 218c0-7 6-12 13-12s12 4 12 10c0 6-6 9-9 12-2 2-3 4-3 7" />
        <circle cx="523" cy="244" r="1.8" fill="#7B59C2" />
        <path d="M484 274h32c6 0 12-5 18-10l12-8c4-2 8 2 5 6l-17 18c-5 5-12 8-20 8h-30v-14Z" />

        {/* Envelope (lower-left) */}
        <rect x="134" y="348" width="76" height="54" rx="5" />
        <path d="M134 352l38 30 38-30" />

        {/* Floating decorative shapes (x, o, dashes) */}
        <circle cx="258" cy="118" r="5" />
        <circle cx="420" cy="108" r="6" />
        <circle cx="198" cy="310" r="5" />
        <circle cx="468" cy="166" r="4" />
        <circle cx="556" cy="296" r="4" />
        <circle cx="236" cy="300" r="6" />
        <circle cx="384" cy="294" r="5" />
        <path d="M236 62l8 8m0-8l-8 8M442 62l8 8m0-8l-8 8M188 156l8 8m0-8l-8 8M326 154l8 8m0-8l-8 8M532 162l8 8m0-8l-8 8M470 296l8 8m0-8l-8 8M112 316l8 8m0-8l-8 8M228 380h18M228 390h12M486 196h16M554 242h14" />
      </g>

      {/* Tilted Dark Tablet / Monitor Frame */}
      <g transform="translate(150, 405)">
        {/* Outer light bezel shadow */}
        <rect
          x="16"
          y="22"
          width="380"
          height="325"
          rx="32"
          transform="skewX(-7)"
          fill="#E9DFFE"
          opacity="0.7"
        />
        {/* Main black screen frame */}
        <rect
          x="8"
          y="16"
          width="374"
          height="325"
          rx="28"
          transform="skewX(-7)"
          fill="#0B0B10"
        />
      </g>

      {/* Floating Checkmark Badge (left of monitor) */}
      <g transform="translate(86, 424)">
        <rect
          x="-12"
          y="-12"
          width="154"
          height="96"
          rx="48"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity="0.55"
        />
        <circle cx="36" cy="36" r="34" fill="#FFFFFF" />
        <path
          d="M23 36.5l9 9.5 18-20"
          stroke="#6741A8"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Stylized Character */}
      <g transform="translate(178, 250)">
        {/* Hair (back) */}
        <path
          d="M150 42c16-24 44-32 62-16 14 13 18 35 16 56 14 4 38 6 48 22 9 14 1 36-18 46-12 7-28 8-40 16-12 8-22 24-38 28-24 6-52-10-62-34-10-24-4-56 10-80 6-11 14-24 22-38Z"
          fill="#0B0B10"
        />

        {/* Neck */}
        <path d="M174 166h24v34c0 8-6 14-12 14s-12-6-12-14v-34Z" fill="#FFFFFF" />

        {/* Face */}
        <path
          d="M164 114c0-26 14-44 26-44 16 0 28 20 26 48-2 26-14 46-28 46-14 0-24-22-24-50Z"
          fill="#FFFFFF"
        />
        {/* Hair front sweep */}
        <path
          d="M160 116c2-34 22-56 44-56 10 0 18 6 20 14-12-4-24 2-32 14-10 14-14 34-24 42-6 4-8-4-8-14Z"
          fill="#0B0B10"
        />

        {/* Headset on character */}
        <ellipse cx="215" cy="126" rx="5.5" ry="11" fill="#6741A8" stroke="#0B0B10" strokeWidth="1.5" />
        <path
          d="M214 136c-3 10-12 15-22 15"
          stroke="#2E1A5E"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="190" cy="151" r="3" fill="#2E1A5E" />

        {/* Torso / Purple Sweater */}
        <path
          d="M96 244c10-22 32-44 62-48h58c38 4 64 26 76 62l22 104c4 20 6 70 6 108H116l-6-120-26 24-24-48 36-82Z"
          fill="#6741A8"
        />
        {/* Sleeve shading */}
        <path
          d="M254 294l10 176"
          stroke="#4F2E8C"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M122 296l-10 174"
          stroke="#4F2E8C"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Left arm & OK hand gesture */}
        <path
          d="M94 256c-12 36-22 76-26 112-2 18 8 34 24 32 14-2 22-18 28-40l20-66"
          fill="#FFFFFF"
        />
        {/* Hand making OK sign */}
        <g transform="translate(50, 146)">
          {/* Raised fingers */}
          <path
            d="M28 56L10 16c-2-5 4-9 8-5l22 36"
            fill="#FFFFFF"
            stroke="#0B0B10"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M36 52L28 4c-1-6 7-7 9-1l11 46"
            fill="#FFFFFF"
            stroke="#0B0B10"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M46 54l6-44c1-6 9-5 8 1l-4 46"
            fill="#FFFFFF"
            stroke="#0B0B10"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Palm & OK loop */}
          <path
            d="M20 60c0-14 14-22 30-20 14 2 22 14 20 30-2 18-10 34-18 48H28c-6-18-8-38-8-58Z"
            fill="#FFFFFF"
          />
          {/* Thumb & index circle */}
          <circle cx="52" cy="70" r="10.5" fill="#0B0B10" />
          <path
            d="M34 62c8-8 24-8 28 6 3 10-5 20-16 18-8-1-12-8-10-15"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Foreground White Accent Rings & Wavy Lines */}
      <g stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.9">
        {/* Right rings */}
        <circle cx="486" cy="406" r="13" opacity="0.45" />
        <circle cx="486" cy="406" r="6" />
        <circle cx="522" cy="406" r="7.5" />
        <circle cx="554" cy="406" r="8.5" />

        {/* Right wavy line */}
        <path d="M510 536c10-12 20-12 30 0s20 12 30 0 20-12 30 0" fill="none" />

        {/* Bottom-left wavy line */}
        <path d="M98 634c10-11 20-11 30 0s20 11 30 0 20-11 30 0" fill="none" opacity="0.8" />
      </g>
    </svg>
  )
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) {
        setError(error.message)
      } else {
        router.push('/dashboard')
      }
    } catch (err) {
      setError(err?.message || 'An unexpected error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left Panel: Auth Form */}
      <div className="relative flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 bg-white">
        {/* Brand Header */}
        <div>
          <NexaLogo />
        </div>

        {/* Centered Form */}
        <div className="w-full max-w-[380px] mx-auto my-auto py-10">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Please enter your details
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{error}</span>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#6741A8]/20 focus:border-[#6741A8] transition"
                placeholder="name@company.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 pr-10 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#6741A8]/20 focus:border-[#6741A8] transition"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-4 w-4" />
                  ) : (
                    <EyeIcon className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center pt-0.5">
              <label htmlFor="remember-me" className="flex items-center cursor-pointer select-none">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-[#6741A8] accent-[#6741A8] focus:ring-[#6741A8]"
                />
                <span className="ml-2 text-sm text-gray-700">Remember me</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2.5 px-4 bg-[#6741A8] hover:bg-[#583596] active:scale-[0.995] text-white text-sm font-medium rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6741A8] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
                  <span>Signing in...</span>
                </span>
              ) : (
                'Sign in'
              )}
            </button>
          </form>
        </div>

        {/* Subtle Footer */}
        <div className="text-xs text-gray-400">
          © {new Date().getFullYear()} NexaCRM. All rights reserved.
        </div>
      </div>

      {/* Right Panel: Purple Illustration */}
      <div className="hidden lg:flex relative bg-[#A483E6] items-center justify-center overflow-hidden">
        <LoginIllustration />
      </div>
    </div>
  )
}
