/** @type {import('tailwindcss').Config} */
import colors from "tailwindcss/colors"

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
            50: "#fdf2f7",
            100: "#fce7f1",
            200: "#f9d0e4",
            300: "#f4a8cb",
            400: "#e05a9a",
            500: "#d63d88",
            600: "#B72474",
            700: "#9a1d62",
            800: "#801b54",
            900: "#6b1a49",
            950: "#3f0a28"
        },
        secondary: colors.gray,

        provider: {
          apple: '#000000',
          bitbucket: '#0052CC',
          discord: '#5865F2',
          facebook: '#1877F2',
          github: '#181717',
          gitlab: '#FC6D26',
          google: '#4285F4',
          instagram: '#E4405F',
          linkedin: '#0A66C2',
          microsoft: '#5E5E5E',
          oidc: '#F78C40',
          openshift: '#EE0000',
          paypal: '#00457C',
          slack: '#4A154B',
          stackoverflow: '#F58025',
          twitter: '#1DA1F2',
        }
      }
    },
  },
  plugins: [],
}

