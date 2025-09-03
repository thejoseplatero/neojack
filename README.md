# Neojack

A modern chat UI built with Next.js, TypeScript, and Tailwind CSS. This project provides a beautiful, responsive chat interface that can be easily integrated with any AI service.

## Features

- 🎨 Modern glass morphism design
- 📱 Fully responsive
- ⚡ Real-time typing indicators
- 🎭 Smooth animations with Framer Motion
- 🎯 TypeScript for type safety
- �� Custom Tailwind CSS configuration
- 🔧 Easy to customize and extend

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd neojack
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and Tailwind components
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main chat page
├── components/
│   └── ui/
│       ├── Button.tsx       # Reusable button component
│       ├── Glass.tsx        # Glass morphism components
│       ├── Input.tsx        # Input and textarea components
│       ├── Logo.tsx         # Logo components
│       └── EngineSelector.tsx # Feature selector
```

## Customization

### Adding AI Integration

To integrate with your preferred AI service, modify the `handleSendMessage` function in `src/app/page.tsx`:

```typescript
const handleSendMessage = async () => {
  // ... existing code ...
  
  try {
    // Replace this with your AI API call
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage })
    });
    
    const data = await response.json();
    // Handle the response...
  } catch (error) {
    // Handle errors...
  }
};
```

### Styling

The project uses a custom Tailwind configuration with glass morphism effects. You can customize:

- Colors in `tailwind.config.ts`
- Glass effects in `src/app/globals.css`
- Component styles in individual component files

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

Build the project:
```bash
npm run build
```

The built files will be in the `.next` directory.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Icons from [Lucide React](https://lucide.dev/)
