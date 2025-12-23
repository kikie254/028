/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
  	extend: {
  		colors: {
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		animation: {
  			'fade-in-up': 'fadeInUp 1s ease-out',
  			'fade-in-left': 'fadeInLeft 1s ease-out',
  			'fade-in-scale': 'fadeInScale 1s ease-out',
  			'float-1': 'float1 20s ease-in-out infinite',
  			'float-2': 'float2 25s ease-in-out infinite',
  			'slide-in-right': 'slideInRight 0.8s ease-out',
  			'bounce-in': 'bounceIn 1s ease-out',
  			'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
  			'slide-show': 'slideShow 15s ease-in-out infinite'
  		},
  		keyframes: {
  			fadeInUp: {
  				'0%': { opacity: '0', transform: 'translateY(30px)' },
  				'100%': { opacity: '1', transform: 'translateY(0)' }
  			},
  			fadeInLeft: {
  				'0%': { opacity: '0', transform: 'translateX(-30px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' }
  			},
  			fadeInScale: {
  				'0%': { opacity: '0', transform: 'scale(0.8)' },
  				'100%': { opacity: '1', transform: 'scale(1)' }
  			},
  			float1: {
  				'0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
  				'33%': { transform: 'translate(100px, -50px) rotate(120deg)' },
  				'66%': { transform: 'translate(0, 0) rotate(240deg)' }
  			},
  			float2: {
  				'0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
  				'25%': { transform: 'translate(-100px, 50px) rotate(90deg)' },
  				'50%': { transform: 'translate(0, 0) rotate(180deg)' },
  				'75%': { transform: 'translate(100px, -25px) rotate(270deg)' }
  			},
  			slideInRight: {
  				'0%': { opacity: '0', transform: 'translateX(50px)' },
  				'100%': { opacity: '1', transform: 'translateX(0)' }
  			},
  			bounceIn: {
  				'0%': { opacity: '0', transform: 'scale(0.3)' },
  				'50%': { opacity: '1', transform: 'scale(1.05)' },
  				'70%': { transform: 'scale(0.9)' },
  				'100%': { opacity: '1', transform: 'scale(1)' }
  			},
  			pulseGlow: {
  				'0%, 100%': { boxShadow: '0 0 20px rgba(255, 165, 0, 0.5)' },
  				'50%': { boxShadow: '0 0 40px rgba(255, 165, 0, 0.8), 0 0 60px rgba(255, 165, 0, 0.4)' }
  			},
  			slideShow: {
  				'0%': { transform: 'translateX(0%)' },
  				'20%': { transform: 'translateX(0%)' },
  				'25%': { transform: 'translateX(-100%)' },
  				'45%': { transform: 'translateX(-100%)' },
  				'50%': { transform: 'translateX(-200%)' },
  				'70%': { transform: 'translateX(-200%)' },
  				'75%': { transform: 'translateX(-300%)' },
  				'95%': { transform: 'translateX(-300%)' },
  				'100%': { transform: 'translateX(0%)' }
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
