import { useState } from 'react'
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { Map, Layers, Info } from 'lucide-react'
import { MapContainer, TileLayer, Polygon, Tooltip as LeafletTooltip, LayerGroup, Polyline, CircleMarker, Popup } from 'react-leaflet'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const DESA_CENTER = [-6.8174, 107.3245]

// Approximate zone polygons around Desa Sarimukti
const zones = {
  permukiman: {
    label: 'Permukiman', color: '#3B82F6', fillOpacity: 0.35,
    coords: [[-6.8140, 107.3210], [-6.8140, 107.3270], [-6.8185, 107.3275], [-6.8185, 107.3205]],
  },
  pertanian: {
    label: 'Pertanian', color: '#22C55E', fillOpacity: 0.35,
    coords: [[-6.8185, 107.3205], [-6.8185, 107.3265], [-6.8220, 107.3270], [-6.8220, 107.3200]],
  },
  industri: {
    label: 'Industri', color: '#F59E0B', fillOpacity: 0.35,
    coords: [[-6.8140, 107.3270], [-6.8140, 107.3310], [-6.8180, 107.3315], [-6.8185, 107.3275]],
  },
  rth: {
    label: 'RTH', color: '#10B981', fillOpacity: 0.35,
    coords: [[-6.8100, 107.3215], [-6.8100, 107.3280], [-6.8140, 107.3270], [-6.8140, 107.3210]],
  },
  fasum: {
    label: 'Fas. Umum', color: '#8B5CF6', fillOpacity: 0.3,
    coords: [[-6.8155, 107.3230], [-6.8155, 107.3255], [-6.8175, 107.3255], [-6.8175, 107.3230]],
  },
  drainase: { label: 'Drainase', color: '#67E8F9', fillOpacity: 0, polyline: true,
    coords: [[-6.8100, 107.3200], [-6.8220, 107.3200]],
    coords2: [[-6.8100, 107.3290], [-6.8220, 107.3290]],
  },
  jalan: { label: 'Jaringan Jalan', color: '#F87171', fillOpacity: 0, polyline: true,
    coords: [[-6.8100, 107.3245], [-6.8220, 107.3245]],
    coords2: [[-6.8174, 107.3190], [-6.8174, 107.3310]],
  },
}

const fasilitas = [
  { pos: [-6.8174, 107.3245], label: 'Kantor Desa Sarimukti', icon: '🏛️' },
  { pos: [-6.8158, 107.3238], label: 'Masjid Al-Ikhlas', icon: '🕌' },
  { pos: [-6.8195, 107.3258], label: 'Bank Sampah', icon: '♻️' },
  { pos: [-6.8145, 107.3282], label: 'PLTS — Panel Surya', icon: '⚡' },
  { pos: [-6.8210, 107.3228], label: 'Sawah / Pertanian', icon: '🌾' },
  { pos: [-6.8162, 107.3258], label: 'Posyandu Melati', icon: '🏥' },
]

const zonasiData = [
  { name: 'Permukiman', value: 35, color: '#3B82F6' },
  { name: 'Pertanian', value: 30, color: '#22C55E' },
  { name: 'RTH', value: 15, color: '#10B981' },
  { name: 'Industri', value: 12, color: '#F59E0B' },
  { name: 'Infrastruktur', value: 5, color: '#94A3B8' },
  { name: 'Fas. Umum', value: 3, color: '#8B5CF6' },
]

const proyeksiData = [
  { year: '2024', permukiman: 437, pertanian: 375, rth: 187 },
  { year: '2025', permukiman: 460, pertanian: 360, rth: 195 },
  { year: '2026', permukiman: 485, pertanian: 345, rth: 205 },
  { year: '2027', permukiman: 510, pertanian: 330, rth: 215 },
  { year: '2028', permukiman: 538, pertanian: 312, rth: 225 },
]

const perubahanData = [
  { year: '2020', lahan_baru: 12 }, { year: '2021', lahan_baru: 18 },
  { year: '2022', lahan_baru: 15 }, { year: '2023', lahan_baru: 22 },
  { year: '2024', lahan_baru: 28 },
]

const TT = { contentStyle: { background: '#0F172A', border: 'none', borderRadius: 10, fontSize: 12, color: '#fff' } }

const layerDefs = [
  { id: 'permukiman', label: 'Permukiman',      color: '#3B82F6', active: true },
  { id: 'industri',   label: 'Industri',        color: '#F59E0B', active: true },
  { id: 'pertanian',  label: 'Pertanian',       color: '#22C55E', active: true },
  { id: 'rth',        label: 'RTH',             color: '#10B981', active: true },
  { id: 'fasum',      label: 'Fas. Umum',       color: '#8B5CF6', active: true },
  { id: 'drainase',   label: 'Drainase',        color: '#67E8F9', active: false },
  { id: 'jalan',      label: 'Jaringan Jalan',  color: '#F87171', active: true },
]

export default function SitePlanPage() {
  const [activeLayers, setActiveLayers] = useState(() =>
    layerDefs.reduce((acc, l) => ({ ...acc, [l.id]: l.active }), {})
  )

  const toggleLayer = (id) => setActiveLayers(prev => ({ ...prev, [id]: !prev[id] }))

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 font-poppins">📐 Site Plan Desa</h1>
        <p className="text-sm text-gray-500 font-semibold mt-0.5">GIS Dashboard Tata Ruang &amp; Perencanaan Wilayah Desa Sarimukti</p>
      </div>

      {/* Main GIS Panel */}
      <div className="grid lg:grid-cols-[1fr_280px] gap-4">

        {/* Leaflet Map */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Map size={16} className="text-[#166534]" />
              <h2 className="font-black text-slate-900 font-poppins text-sm">Peta Tata Ruang Interaktif</h2>
            </div>
            <span className="text-[10px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
              GIS Live
            </span>
          </div>

          <div style={{ height: 460 }}>
            <MapContainer
              center={DESA_CENTER}
              zoom={14}
              style={{ height: '100%', width: '100%' }}
              scrollWheelZoom={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Zone Polygons */}
              {['permukiman','pertanian','industri','rth','fasum'].map(zoneId => {
                const z = zones[zoneId]
                if (!activeLayers[zoneId]) return null
                return (
                  <Polygon
                    key={zoneId}
                    positions={z.coords}
                    pathOptions={{ color: z.color, fillColor: z.color, fillOpacity: z.fillOpacity, weight: 2 }}
                  >
                    <LeafletTooltip sticky>
                      <span style={{ fontWeight: 700, fontSize: 12 }}>{z.label}</span>
                    </LeafletTooltip>
                  </Polygon>
                )
              })}

              {/* Jalan */}
              {activeLayers.jalan && <>
                <Polyline positions={zones.jalan.coords}  pathOptions={{ color: '#F87171', weight: 3, dashArray: '8,4' }} />
                <Polyline positions={zones.jalan.coords2} pathOptions={{ color: '#F87171', weight: 2.5, dashArray: '6,4' }} />
              </>}

              {/* Drainase */}
              {activeLayers.drainase && <>
                <Polyline positions={zones.drainase.coords}  pathOptions={{ color: '#67E8F9', weight: 2 }} />
                <Polyline positions={zones.drainase.coords2} pathOptions={{ color: '#67E8F9', weight: 2 }} />
              </>}

              {/* Fasilitas markers */}
              {fasilitas.map((f, i) => (
                <CircleMarker
                  key={i}
                  center={f.pos}
                  radius={9}
                  fillColor="#166534"
                  color="white"
                  weight={2}
                  fillOpacity={0.9}
                >
                  <Popup>
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 12 }}>
                      <p style={{ fontWeight: 800, margin: 0 }}>{f.icon} {f.label}</p>
                      <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: 11 }}>Desa Sarimukti, Cipatat</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-4">
          {/* Layer control */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <Layers size={14} className="text-[#166634]" />
              <h3 className="font-black text-slate-800 text-xs font-poppins uppercase tracking-wider">Kontrol Layer</h3>
            </div>
            <div className="space-y-2.5">
              {layerDefs.map(({ id, label, color }) => (
                <label key={id} className="flex items-center gap-2.5 cursor-pointer group">
                  <div
                    onClick={() => toggleLayer(id)}
                    className={`w-8 h-4 rounded-full transition-all duration-200 relative shrink-0 ${activeLayers[id] ? 'bg-emerald-500' : 'bg-gray-200'}`}
                  >
                    <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-all duration-200 ${activeLayers[id] ? 'left-4' : 'left-0.5'}`} />
                  </div>
                  <div className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: color }} />
                  <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Zonasi Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 mb-3">
              <Info size={14} className="text-[#166634]" />
              <h3 className="font-black text-slate-800 text-xs font-poppins uppercase tracking-wider">Legenda Zonasi</h3>
            </div>
            <div className="space-y-2.5">
              {zonasiData.map(({ name, value, color }) => (
                <div key={name}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: color }} />
                      <span className="text-xs font-semibold text-slate-600">{name}</span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-700">{value}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Zoning Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <h3 className="font-black text-slate-800 text-xs font-poppins uppercase tracking-wider mb-3">📏 Info Wilayah</h3>
            <div className="space-y-2">
              {[
                ['Total Luas', '1.250 Ha'],
                ['Permukiman', '437 Ha'],
                ['Pertanian', '375 Ha'],
                ['RTH', '187 Ha'],
                ['Industri', '150 Ha'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <span className="text-[11px] font-semibold text-gray-500">{k}</span>
                  <span className="text-[11px] font-extrabold text-slate-700">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Charts */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">🥧 Persentase Zonasi</h2>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={zonasiData} cx="50%" cy="50%" outerRadius={70} paddingAngle={2} dataKey="value"
                  label={({ name, value }) => `${value}%`} labelLine={false}>
                  {zonasiData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip {...TT} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">📊 Proyeksi Kebutuhan Lahan (Ha)</h2>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={proyeksiData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={10} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={10} stroke="#94A3B8" tickLine={false} width={40} />
                <Tooltip {...TT} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 10 }} />
                <Line name="Permukiman" dataKey="permukiman" stroke="#3B82F6" strokeWidth={2} dot={false} />
                <Line name="Pertanian"  dataKey="pertanian"  stroke="#22C55E" strokeWidth={2} dot={false} />
                <Line name="RTH"        dataKey="rth"        stroke="#10B981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-black text-slate-900 font-poppins text-sm mb-4">🔄 Perubahan Penggunaan Lahan (Ha/th)</h2>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={perubahanData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="year" fontSize={10} stroke="#94A3B8" tickLine={false} />
                <YAxis fontSize={10} stroke="#94A3B8" tickLine={false} width={35} unit="Ha" />
                <Tooltip {...TT} /><Bar name="Perubahan (Ha)" dataKey="lahan_baru" fill="#F59E0B" radius={[5,5,0,0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
