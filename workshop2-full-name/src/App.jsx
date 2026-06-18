import { useState } from 'react'
import FullNameApp from './components/FullNameApp'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Workshop 2 — Full Name App</h1>
        <p>Learning <code>useState</code> and controlled inputs</p>
      </header>
      <FullNameApp />
    </div>
  )
}

export default App