/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // hover: styles only on devices that can really hover (no sticky taps on phones)
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        cobalt: { DEFAULT: "#0a1a9c", deep: "#06106e", light: "#2a3fd6", soft: "#e8ecff", sky: "#9fb0ff" },
        ink: "#0b1446", // dark navy: the darkest color on the site (no black)
        paper: "#f4f6ff",
        // Tone-aware colors: change with the section's data-tone
        fg: "var(--fg)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: "var(--accent)",
        surface: "var(--surface)",
      },
      fontFamily: {
        sans: ["Geist", "system-ui", "sans-serif"],
        mono: ['"Geist Mono"', "ui-monospace", "monospace"],
        pixel: ["Silkscreen", "monospace"],
      },
      keyframes: {
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } },
        spin: { to: { transform: "rotate(360deg)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        blink: { "50%": { opacity: "0" } },
        dash: { to: { strokeDashoffset: "var(--dash, -8)" } },
        "bulb-on": { from: { opacity: "0" }, to: { opacity: "1" } },
        "bulb-twinkle": { "0%,55%": { opacity: "1" }, "60%,85%": { opacity: "0.38" }, "90%,100%": { opacity: "1" } },
        twinkle: { "0%,100%": { opacity: "0.55" }, "50%": { opacity: "1" } },
        flicker: { "0%,100%": { opacity: "0.85" }, "50%": { opacity: "0.3" } },
        wave: { "0%,100%": { opacity: "0.25" }, "35%": { opacity: "1" } },
        sparkle: { "0%,100%": { opacity: "0.3" }, "50%": { opacity: "1" } },
        hop: { "0%,100%": { transform: "translateY(0)" }, "40%": { transform: "translateY(-14%)" } },
        snow: { from: { transform: "translate3d(0,-100%,0)" }, to: { transform: "translate3d(var(--drift,0px),100%,0)" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        flicker: "flicker 0.5s steps(1) infinite",
        wave: "wave 1.3s ease-in-out infinite",
        sparkle: "sparkle 2.4s ease-in-out infinite",
        blink: "blink 1.1s steps(1) infinite",
        floaty: "floaty 6s ease-in-out infinite",
        twinkle: "twinkle 4s ease-in-out infinite",
        dash: "dash 0.8s linear infinite",
        bulb: "bulb-on 0.25s steps(2) both, bulb-twinkle 2.8s steps(3) infinite",
        hop: "hop 0.45s cubic-bezier(0.3,1.5,0.5,1)",
        snow: "snow 20s linear infinite",
      },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
