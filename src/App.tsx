import { Routes, Route } from "react-router-dom";

import Home from './pages/Home'
import Fashion from './pages/Fashion'
import Catalogue from './pages/Catalogue'
import Favourite from './pages/Favourite'
import Lifestyle from './pages/Lifestyle'
import Login from './pages/Login'
import Signup from './pages/Signup'

import Header from './components/Header'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/fashion" element={<Fashion />} />
        <Route path="/favourite" element={<Favourite />} />
        <Route path="/lifestyle" element={<Lifestyle />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
