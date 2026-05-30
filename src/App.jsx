import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRouter from './routes/AppRouter'

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <section className="h-96 dark:bg-gray-800 grid place-content-center">
        <p className="text-8xl font-black text-white">The Rick and Morty API</p>
      </section>

      <main className="flex-1">
        <AppRouter />
      </main>

      <Footer />
    </div>
  )
}

export default App
