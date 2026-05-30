import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Welcome from '../pages/Welcome'
import CharacterDetail from '../pages/CharacterDetail'
import NotFound from '../pages/NotFound'

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/character/:id" element={<CharacterDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRouter
