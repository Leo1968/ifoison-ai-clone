"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

// Social Media Configuration
const SOCIAL_LINKS = {
  weibo: "https://weibo.com/replace_with_your_id",
  xiaohongshu: "https://www.xiaohongshu.com/user/profile/replace_with_your_id",
  x: "https://x.com/replace_with_your_username",
  facebook: "https://facebook.com/replace_with_your_page_id",
}

// Icons (Inline SVG)
const Icons = {
  WeChat: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 111.366 90" fill="currentColor" {...props}>
      <path d="M0 33.466c0 10.04 5.474 19.213 13.933 25.286.746.496 1.12 1.24 1.12 2.231 0 .248-.125.62-.125.868-.622 2.479-1.742 6.57-1.866 6.693-.124.372-.249.62-.249.992 0 .744.622 1.363 1.369 1.363.248 0 .497-.124.746-.248l8.832-5.082c.622-.371 1.369-.62 2.115-.62.374 0 .871 0 1.244.125 4.106 1.24 8.584 1.859 13.187 1.859 22.267 0 40.306-14.998 40.306-33.467S62.573 0 40.306 0C18.038 0 0 14.998 0 33.466" />
      <path d="M77.86 86.628c3.847 0 7.57-.5 10.92-1.498.249-.125.621-.125.993-.125.62 0 1.241.25 1.738.5l7.322 4.245c.248.125.372.25.62.25.62 0 1.117-.5 1.117-1.124 0-.25-.124-.5-.124-.874 0-.125-.993-3.497-1.49-5.62-.123-.25-.123-.5-.123-.749 0-.75.372-1.374.993-1.873 7.073-5.12 11.54-12.738 11.54-21.23 0-15.485-15.015-28.098-33.506-28.098S44.353 42.92 44.353 58.53c0 15.485 15.016 28.098 33.507 28.098z" />
      <path d="M32.05 22.662c0 2.891-2.288 5.18-5.18 5.18s-5.18-2.289-5.18-5.18 2.29-5.18 5.18-5.18 5.18 2.289 5.18 5.18M58.92 22.662c0 2.891-2.288 5.18-5.179 5.18s-5.18-2.289-5.18-5.18 2.289-5.18 5.18-5.18 5.18 2.289 5.18 5.18" className="fill-background" />
      <path d="M84.82 49.856c0 2.518 2.015 4.532 4.533 4.532s4.532-2.014 4.532-4.532-2.014-4.532-4.532-4.532-4.533 2.014-4.533 4.532M62.482 49.856c0 2.518 2.014 4.532 4.532 4.532s4.533-2.014 4.533-4.532-2.015-4.532-4.533-4.532-4.532 2.014-4.532 4.532" className="fill-background" />
    </svg>
  ),
  Weibo: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 50.497 40.648" fill="currentColor" {...props}>
      <path d="M50.448 12.132c.217 2.814-.259 6.186-2.117 6.351-3.033.271-1.451-3.07-1.411-5.081.111-5.829-4.865-9.879-9.739-9.879-1.381 0-4.588.936-4.094-1.976.222-1.284 1.31-1.266 2.399-1.411 8.197-1.093 14.386 4.546 14.962 11.996z" />
      <path d="M37.04 18.907c3.524 1.928 7.758 2.888 7.056 8.61-.168 1.371-.998 3.203-1.834 4.373-5.957 8.339-23.924 11.844-35.144 5.506C3.355 35.269-.539 32.159.062 25.962c.517-5.333 4.103-9.464 7.622-12.983 3.357-3.359 6.897-5.987 11.714-7.198 5.226-1.314 6.771 3.043 5.363 7.339 3.027-.203 9.442-3.582 12.279-.282 1.25 1.454.771 4.058 0 6.069zm-3.811 13.548c1.129-1.28 2.264-3.231 2.257-5.503-.015-7.014-8.851-9.605-15.806-9.033-3.804.312-6.363 1.115-9.033 2.682-2.179 1.279-4.729 3.36-5.363 6.491-1.427 7.041 6.231 10.35 11.855 10.726 6.498.437 13.002-1.857 16.09-5.363z" />
      <path d="M43.531 12.132c.296 2.149-.319 4.011-1.552 4.093-2.056.137-1.287-1.408-1.412-3.246-.078-1.132-1.016-2.439-1.835-2.823-1.606-.752-4.093.548-4.093-1.693 0-1.664 1.443-1.491 2.259-1.553 3.574-.272 6.216 2.191 6.633 5.222z" />
      <path d="M27.019 26.246c3.007 9.088-12.66 13.314-15.525 5.504-1.917-5.223 2.686-9.377 7.48-9.879 4.093-.429 7.144 1.658 8.045 4.375zm-7.198 1.553c.638 1.104 2.105.311 1.976-.564-.154-1.013-1.989-.863-1.976.564zm-2.541 4.799c2.634-.627 2.988-5.588-.988-4.658-3.34.78-2.694 5.533.988 4.658z" />
    </svg>
  ),
  Xiaohongshu: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 256 256" fill="currentColor" {...props}>
      <path d="M 29,0.33332825 C 13.959937,3.4666748 1.5356731,15.204498 0,31 -1.586103,47.314209 0,64.597672 0,81 v 102 c 0,18.76035 -4.7369685,44.19888 7.3333335,60 C 20.372129,260.06897 44.156731,256 63,256 h 111 35 c 5.78276,0 12.33244,0.84741 18,-0.33333 15.0401,-3.13336 27.46432,-14.87115 29,-30.66667 1.58612,-16.31419 0,-33.59769 0,-50 V 73 C 256,54.239685 260.73697,28.801102 248.66667,13 235.62787,-4.0689697 211.84329,0 193,0 H 82 47 C 41.217228,0 34.667561,-0.84741211 29,0.33332825 M 120,91 l -7,19 h 12 l -10,24 9,1 c -0.98794,2.68155 -2.31718,7.73317 -4.33334,9.83334 C 118.18945,146.3721 115.92654,146 114,146 c -4.35942,0 -13.16798,1.80539 -15.5,-3 -1.069664,-2.20416 0.465553,-4.98451 1.333336,-7 1.813624,-4.21228 4.222554,-8.51549 5.166664,-13 -2.17548,0 -4.92464,0.42967 -7,-0.33333 -7.778526,-2.85974 0.874031,-15.36435 2.66666,-19.66667 1.25875,-3.020981 2.75652,-9.584732 5.5,-11.5 C 110.01874,88.810822 115.88325,90.674988 120,91 m -79,63 c 2.750713,0 6.837379,0.81721 8.5,-2 1.769028,-2.99753 0.5,-9.58963 0.5,-13 V 106 C 50,102.90659 48.438198,93.464493 51.166668,91.5 53.41069,89.884308 62.832935,90.226166 63.833332,93 65.47065,97.539825 64,105.16241 64,110 v 32 c 0,5.48389 0.949112,11.8645 -1.333332,17 -2.177158,4.89861 -12.303417,9.27243 -17.333336,5.5 C 43.120155,162.84012 41.545292,156.59013 41,154 M 193,91 v 5 c 3.72887,0 8.4108,-0.763367 12,0.333328 11.97635,3.659424 11,15.422502 11,25.666672 1.99706,0 4.04419,-0.15562 6,0.33333 11.49335,2.87334 10,14.36401 10,23.66667 0,4.95615 0.93086,10.82184 -2.33333,15 -3.59567,4.60246 -9.48195,4 -14.66667,4 -1.6116,0 -4.26318,0.51051 -5.66667,-0.5 -2.62326,-1.88875 -3.78159,-7.50485 -4.33333,-10.5 3.28711,0 9.2179,1.12517 11.83333,-1.33334 C 219.9164,149.76859 218.65411,138.43454 215,136.5 c -1.93661,-1.02527 -4.88672,-0.5 -7,-0.5 h -15 v 29 h -14 v -29 h -14 v -14 h 14 v -12 h -9 V 96 h 9 v -5 h 14 m -32,5 v 14 h -8 v 42 h 13 v 13 H 120 L 125.33334,152.5 138,152 v -42 h -8 V 96 h 31 m 57,14 c 0,-2.84204 -0.51608,1.47952 -1.5,-0.5 -0.99951,-2.01111 -0.5,-5.52048 -0.5,-8.5 V 106 h -13 v 20 c 0,4.86819 -0.94911,10.1355 1.33333,15 2.17716,4.63945 12.30342,9.72757 17.33334,5.5 C 216.54651,138.35599 218.12137,133.40987 218.66667,131 M 82,217 c 0,3.3137 2.686292,6 6,6 3.313708,0 6,-2.6863 6,-6 0,-3.3137 -2.686292,-6 -6,-6 -3.313708,0 -6,2.6863 -6,6 z m 86,0 c 0,3.3137 2.68629,6 6,6 3.31371,0 6,-2.6863 6,-6 0,-3.3137 -2.68629,-6 -6,-6 -3.31371,0 -6,2.6863 -6,6 z" />
    </svg>
  ),
  X: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0.254 0.25 500 451.954" fill="currentColor" {...props}>
      <path d="M394.033.25h76.67L303.202 191.693l197.052 260.511h-154.29L225.118 294.205 86.844 452.204H10.127l179.16-204.77L.254.25H158.46l109.234 144.417zm-26.908 406.063h42.483L135.377 43.73h-45.59z" />
    </svg>
  ),
  Facebook: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="126.445 2.281 589 589" fill="currentColor" {...props}>
      <circle cx="420.945" cy="296.781" r="294.5" />
      <path d="m516.704 92.677h-65.239c-38.715 0-81.777 16.283-81.777 72.402.189 19.554 0 38.281 0 59.357h-44.788v71.271h46.174v205.177h84.847v-206.531h56.002l5.067-70.117h-62.531s.14-31.191 0-40.249c0-22.177 23.076-20.907 24.464-20.907 10.981 0 32.332.032 37.813 0v-70.403z" className="fill-background" />
    </svg>
  ),
}

export default function SocialMediaBar() {
  const [showQR, setShowQR] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowQR(false)
    }
    window.addEventListener("keydown", handleEsc)
    return () => window.removeEventListener("keydown", handleEsc)
  }, [])

  const socialItems = [
    {
      name: "微信",
      icon: Icons.WeChat,
      color: "hover:text-[#07C160]",
      action: () => setShowQR(true),
      label: "微信",
    },
    {
      name: "微博",
      icon: Icons.Weibo,
      color: "hover:text-[#E6162D]",
      href: SOCIAL_LINKS.weibo,
      label: "微博",
    },
    {
      name: "小红书",
      icon: Icons.Xiaohongshu,
      color: "hover:text-[#FF2442]",
      href: SOCIAL_LINKS.xiaohongshu,
      label: "小红书",
    },
    {
      name: "X",
      icon: Icons.X,
      color: "hover:text-[#000000]",
      href: SOCIAL_LINKS.x,
      label: "X",
    },
    {
      name: "Facebook",
      icon: Icons.Facebook,
      color: "hover:text-[#1877F2]",
      href: SOCIAL_LINKS.facebook,
      label: "Facebook",
    },
  ]

  return (
    <>
      <div 
        className={cn(
          "fixed bottom-4 right-4 z-40 flex items-center transition-all duration-300",
          "md:flex-row md:gap-3",
          isExpanded ? "flex-col-reverse gap-2" : "flex-row gap-2",
          "max-md:bottom-6 max-md:right-6"
        )}
      >
        <button
          className={cn(
            "md:hidden flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform",
            isExpanded ? "rotate-45" : "rotate-0"
          )}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label="Toggle Social Media"
        >
          <span className="text-xl font-bold">+</span>
        </button>

        <div className={cn(
          "flex items-center gap-3 transition-all duration-300",
          "max-md:flex-col-reverse max-md:gap-2",
          !isExpanded && "max-md:hidden md:flex"
        )}>
          {socialItems.map((item, index) => {
            const Icon = item.icon
            const commonClasses = cn(
              "flex items-center justify-center transition-all duration-200 ease-in-out",
              "text-[#666666]",
              item.color,
              "max-md:h-10 max-md:w-10 max-md:rounded-full max-md:bg-white max-md:shadow-md max-md:text-gray-600",
              "md:h-6 md:w-6"
            )

            const iconSize = "h-6 w-6 max-md:h-5 max-md:w-5"

            if (item.action) {
              return (
                <button
                  key={item.name}
                  onClick={item.action}
                  className={commonClasses}
                  aria-label={item.label}
                >
                  <Icon className={iconSize} />
                </button>
              )
            }

            return (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={commonClasses}
                aria-label={item.label}
              >
                <Icon className={iconSize} />
              </a>
            )
          })}
        </div>
      </div>

      {showQR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative rounded-lg bg-white p-6 shadow-xl animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowQR(false)}
              className="absolute right-2 top-2 rounded-full p-1 text-gray-500 hover:bg-gray-100"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex flex-col items-center gap-4">
              <h3 className="text-lg font-semibold">Scan WeChat QR Code</h3>
              <div className="h-[200px] w-[200px] overflow-hidden rounded-md bg-gray-100 flex items-center justify-center border">
                <img 
                   src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://ifoison.ai" 
                   alt="WeChat QR Code"
                   width={200}
                   height={200}
                />
              </div>
              <p className="text-sm text-gray-500">Scan to connect with us</p>
            </div>
          </div>
          <div 
            className="absolute inset-0 -z-10" 
            onClick={() => setShowQR(false)} 
          />
        </div>
      )}
    </>
  )
}
