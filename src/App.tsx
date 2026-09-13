import './App.css'
import { AboutPage } from './pages/AboutPage'
import { BlogPage } from './pages/BlogPage'
import { ProjectsPage } from './pages/ProjectsPage'

function App() {
  const view = new URLSearchParams(window.location.search).get('view')

  if (view === 'about') return <AboutPage />
  if (view === 'blog') return <BlogPage />
  if (view === 'projects') return <ProjectsPage />

  return <AboutPage />
}

export default App
