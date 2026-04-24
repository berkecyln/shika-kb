import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout   from './components/Layout'
import Home     from './pages/Home'
import Course   from './pages/Course'
import Note     from './pages/Note'
import NotFound from './pages/NotFound'

// HashRouter: all routes are prefixed with # → no server config needed on Vercel
// /          → Home (hero + course grid + search + note list)
// /course/:id → Course (lecture accordion for one course)
// /note/:slug → Note (single rendered markdown note)

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/"            element={<Home />}     />
          <Route path="/course/:id"  element={<Course />}   />
          <Route path="/note/:slug"  element={<Note />}     />
          <Route path="*"            element={<NotFound />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
