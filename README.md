# Hidayat Syahidin Ambo - Portfolio

![Portfolio Screenshot](public/images/portfolio-screenshot.png)

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Showcasing my skills, experience, and projects in an interactive and visually appealing way.

## 🚀 Features

- **Modern UI/UX** with smooth animations and transitions
- **Fully Responsive** design that works on all devices
- **Dark/Light Mode** toggle with system preference detection
- **3D Elements** using Three.js and React Three Fiber
- **Interactive Project Showcase** with detailed modals
- **TypeScript** for type safety and better developer experience
- **Optimized Performance** with code splitting and lazy loading

## 🛠️ Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **Icons**: Lucide React Icons
- **Form Handling**: React Hook Form
- **Deployment**: Vercel

## 🏁 Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dayyttt/portofolio-react.git
   cd portofolio-react
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📂 Project Structure

```
my-portfolio/
├── app/                    # App router pages and layouts
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/             # Reusable components
│   ├── sections/           # Page sections
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   └── SkillsSection.tsx
│   ├── ui/                 # UI components
│   └── three/              # 3D components
├── public/                 # Static files
│   └── images/             # Image assets
├── styles/                 # Global styles and animations
└── package.json            # Project dependencies
```

## 🎨 Customization

### Update Your Information

1. **Personal Info**: Update your personal information in the respective section components.
2. **Projects**: Modify the projects data in the ProjectsSection component.
3. **Experience**: Update your work experience in the ExperienceSection component.
4. **Skills**: Customize your skills in the SkillsSection component.

### Styling

- **Colors**: Edit the Tailwind config in `tailwind.config.js`
- **Animations**: Adjust animations in the Framer Motion components
- **Responsive Design**: Use Tailwind's responsive prefixes for different screen sizes

## 🚀 Deployment

### Vercel (Recommended)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1. Push your code to a GitHub repository
2. Import the repository to Vercel
3. Configure the build settings (if needed)
4. Deploy!

### Other Platforms

You can also deploy to other platforms like Netlify, AWS Amplify, or any other static hosting service that supports Next.js.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org/)
- [Lucide Icons](https://lucide.dev/)
