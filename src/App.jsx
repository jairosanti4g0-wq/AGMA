import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Mapa from './components/Mapa'
import EstadoPage from './components/EstadoPage'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<Mapa />} />
      <Route path='/estado/:sigla' element={<EstadoPage />} />
    </Routes>
  )
}
