import React from 'react'
import { useParams, Link } from 'react-router-dom'

const nomesEstados = {
  MA: 'Maranhão',
  PI: 'Piauí',
  CE: 'Ceará',
  RN: 'Rio Grande do Norte',
  PB: 'Paraíba',
  PE: 'Pernambuco',
  AL: 'Alagoas',
  SE: 'Sergipe',
  BA: 'Bahia',
}

export default function EstadoPage() {
  const { sigla } = useParams()
  const nome = nomesEstados[sigla] || sigla

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{nome}</h1>
      <p className="mt-4">Esta é a página dedicada ao estado de {nome}. Adicione texto, imagens, gráficos ou iframes aqui.</p>

      <Link to="/" className="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded">Voltar ao mapa</Link>
    </div>
  )
}
