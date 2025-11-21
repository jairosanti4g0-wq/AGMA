import React, { useEffect } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useNavigate } from 'react-router-dom'

const urlsEstados = {
  MA: 'https://servicodados.ibge.gov.br/api/v3/malhas/21?formato=application/vnd.geo+json',
  PI: 'https://servicodados.ibge.gov.br/api/v3/malhas/22?formato=application/vnd.geo+json',
  CE: 'https://servicodados.ibge.gov.br/api/v3/malhas/23?formato=application/vnd.geo+json',
  RN: 'https://servicodados.ibge.gov.br/api/v3/malhas/24?formato=application/vnd.geo+json',
  PB: 'https://servicodados.ibge.gov.br/api/v3/malhas/25?formato=application/vnd.geo+json',
  PE: 'https://servicodados.ibge.gov.br/api/v3/malhas/26?formato=application/vnd.geo+json',
  AL: 'https://servicodados.ibge.gov.br/api/v3/malhas/27?formato=application/vnd.geo+json',
  SE: 'https://servicodados.ibge.gov.br/api/v3/malhas/28?formato=application/vnd.geo+json',
  BA: 'https://servicodados.ibge.gov.br/api/v3/malhas/29?formato=application/vnd.geo+json',
}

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

export default function Mapa() {
  const navigate = useNavigate()
  useEffect(() => {
    const map = L.map('map').setView([-8, -40], 5)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map)

    Object.keys(urlsEstados).forEach(sigla => {
      fetch(urlsEstados[sigla])
        .then(r => r.json())
        .then(geojson => {
          L.geoJSON(geojson, {
            style: { color: '#333', weight: 1, fillColor: '#90CAF9', fillOpacity: 0.5 },
            onEachFeature: (feature, layer) => {
              layer.bindPopup(`<b>${nomesEstados[sigla]}</b><br><button class='btn-estado' data-sigla='${sigla}'>Abrir</button>`)
              layer.on({
                mouseover: e => e.target.setStyle({ fillColor: '#4CAF50' }),
                mouseout: e => e.target.setStyle({ fillColor: '#90CAF9' }),
                click: () => navigate(`/estado/${sigla}`)
              })
            }
          }).addTo(map)
        }).catch(err => console.error('Erro ao carregar GeoJSON:', err))
    })
    // cleanup on unmount
    return () => { map.remove() }
  }, [navigate])

  return <div id='map'></div>
}
