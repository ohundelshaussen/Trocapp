import { useState } from 'react'

import './index.css'

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-300 to-blue-600 text-white">
      <h1 className="text-4xl font-bold mb-4">Bienvenido a Trocapp 🌎</h1>
      <p className="text-lg mb-6">Tu red social de trueques</p>
      <button className="px-6 py-3 bg-white text-blue-700 rounded-lg hover:bg-blue-100 transition font-medium">
        ¡Comienza ahora!
      </button>
    </div>
  )
}

export default App
