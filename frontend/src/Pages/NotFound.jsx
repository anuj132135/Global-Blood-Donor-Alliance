import React from "react";
import {Link} from "react-router-dom";
function NotFound() {
  return (
    <>
      <main className="flex items-center flex-col justify-center h-screen">
        <div className="text-3xl customFont text-[var(--primary-color)] my-10 text-center">Global Blood Donor Alliance</div>
        <div>
          <svg
            viewBox="0 0 200 220"
            class="w-70 h-70 drop-shadow-lg filter transition-all duration-300 group-hover:drop-shadow-xl  "
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="bloodGradient"
                x1="40"
                y1="20"
                x2="160"
                y2="200"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stop-color="#ef4444"></stop>
                <stop offset="45%" stop-color="#dc2626"></stop>
                <stop offset="90%" stop-color="#991b1b"></stop>
              </linearGradient>
              <linearGradient
                id="glossGradient"
                x1="60"
                y1="40"
                x2="110"
                y2="120"
                gradientUnits="userSpaceOnUse"
              >
                <stop
                  offset="0%"
                  stop-color="#ffffff"
                  stop-opacity="0.45"
                ></stop>
                <stop
                  offset="100%"
                  stop-color="#ffffff"
                  stop-opacity="0.02"
                ></stop>
              </linearGradient>
              <radialGradient
                id="innerShade"
                cx="100"
                cy="180"
                r="80"
                gradientUnits="userSpaceOnUse"
              >
                <stop
                  offset="0%"
                  stop-color="#7f1d1d"
                  stop-opacity="0.35"
                ></stop>
                <stop
                  offset="100%"
                  stop-color="#7f1d1d"
                  stop-opacity="0"
                ></stop>
              </radialGradient>
            </defs>
            <path
              d="M100 15 
                 C100 15, 42 98, 42 145 
                 C42 182 68 206 100 206 
                 C132 206 158 182 158 145 
                 C158 98, 100 15, 100 15 Z"
              fill="url(#bloodGradient)"
            ></path>
            <path
              d="M100 15 
                 C100 15, 42 98, 42 145 
                 C42 182 68 206 100 206 
                 C132 206 158 182 158 145 
                 C158 98, 100 15, 100 15 Z"
              fill="url(#innerShade)"
            ></path>
            <path
              d="M100 28 
                 C90 52, 60 100, 56 138 
                 C53 158, 62 176, 70 184 
                 C62 172, 57 150, 62 132 
                 C67 100, 93 48, 100 28 Z"
              fill="url(#glossGradient)"
            ></path>
            <ellipse
              cx="88"
              cy="62"
              rx="7"
              ry="12"
              transform="rotate(-25 88 62)"
              fill="#ffffff"
              fill-opacity="0.38"
            ></ellipse>
            <g id="character-eyes">
              <circle cx="82" cy="128" r="6" fill="#1e293b"></circle>
              <circle cx="80" cy="126" r="2" fill="#ffffff"></circle>
              <circle cx="118" cy="128" r="6" fill="#1e293b"></circle>
              <circle cx="116" cy="126" r="2" fill="#ffffff"></circle>
            </g>
            <ellipse
              cx="70"
              cy="136"
              rx="6"
              ry="3.5"
              fill="#fecdd3"
              fill-opacity="0.75"
            ></ellipse>
            <ellipse
              cx="130"
              cy="136"
              rx="6"
              ry="3.5"
              fill="#fecdd3"
              fill-opacity="0.75"
            ></ellipse>
            <path
              d="M91 138 Q100 147 109 138"
              stroke="#1e293b"
              stroke-width="3.2"
              stroke-linecap="round"
              fill="none"
            ></path>
            <g transform="translate(100, 168)">
              <circle
                cx="0"
                cy="0"
                r="14"
                fill="#ffffff"
                filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.12))"
              ></circle>
              <rect
                x="-2.5"
                y="-7.5"
                width="5"
                height="15"
                rx="1.5"
                fill="#dc2626"
              ></rect>
              <rect
                x="-7.5"
                y="-2.5"
                width="15"
                height="5"
                rx="1.5"
                fill="#dc2626"
              ></rect>
            </g>
            <g transform="translate(132, 102) rotate(32)">
              <rect
                x="-11"
                y="-5"
                width="22"
                height="10"
                rx="3"
                fill="#fde047"
                fill-opacity="0.9"
                stroke="#ca8a04"
                stroke-width="0.75"
              ></rect>
              <circle cx="-5" cy="0" r="0.8" fill="#ca8a04"></circle>
              <circle cx="0" cy="0" r="0.8" fill="#ca8a04"></circle>
              <circle cx="5" cy="0" r="0.8" fill="#ca8a04"></circle>
            </g>
          </svg>
        </div>
        <h1 className=" text-4xl customFont text-center my-10">Oops! Page Not Found</h1>
        <Link to ="/" className="border p-2 w-80 text-center border-[var(--primary-color)] text-[var(--primary-color)] rounded-full" >Go to home</Link>
      </main>
    </>
  );
}

export default NotFound;
