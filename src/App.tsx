import { Routes, Route } from 'react-router-dom'
import { Landing } from './pages/Landing'
import { LearnIndex } from './pages/LearnIndex'
import { LessonPage } from './pages/LessonPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/learn" element={<LearnIndex />} />
      <Route path="/learn/*" element={<LessonPage />} />
    </Routes>
  )
}
