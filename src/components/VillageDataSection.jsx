import { useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts'
import {
  Users,
  Trash2,
  TrendingUp,
  Activity,
  Zap,
  Leaf,
  Globe,
  Settings
} from 'lucide-react'

// 1. Chart Mock Data Definition
const populationData = [
  { year: '2020', penduduk: 11200 },
  { year: '2021', penduduk: 11540 },
  { year: '2022', penduduk: 11890 },
  { year: '2023', penduduk: 12210 },
  { year: '2024', penduduk: 12547 },
]

const wasteData = [
  { name: 'Organik', value: 45, color: '#166534' }, // Green-800
  { name: 'Anorganik', value: 35, color: '#F59E0B' }, // Amber-500
  { name: 'Daur Ulang', value: 20, color: '#3B82F6' }, // Blue-500
]

const economyData = [
  { year: '2020', Pertanian: 60, Industri: 20, Jasa: 20 },
  { year: '2021', Pertanian: 55, Industri: 25, Jasa: 20 },
  { year: '2022', Pertanian: 50, Industri: 30, Jasa: 20 },
  { year: '2023', Pertanian: 45, Industri: 35, Jasa: 20 },
  { year: '2024', Pertanian: 40, Industri: 40, Jasa: 20 },
]

// 2. Monitoring Programs Data
const monitoringPrograms = [
  {
    name: 'Eco Industry',
    status: 'Active',
    progress: 85,
    desc: 'Hilirisasi pertanian jagung organik dan pengolahan limbah industri skala nasional.',
    icon: Leaf,
    colorClass: 'bg-[#166534]',
    textColorClass: 'text-[#166534]',
    bgColorClass: 'bg-emerald-50'
  },
  {
    name: 'Smart Environment',
    status: 'Running',
    progress: 78,
    desc: 'Sensor IoT kualitas udara, air sungai, dan kelembaban tanah pertanian real-time.',
    icon: Globe,
    colorClass: 'bg-blue-600',
    textColorClass: 'text-blue-600',
    bgColorClass: 'bg-blue-50'
  },
  {
    name: 'Bank Sampah',
    status: 'Completed',
    progress: 100,
    desc: 'Digitalisasi sistem manajemen sirkular tabungan saldo warga untuk sembako BUMDes.',
    icon: Trash2,
    colorClass: 'bg-emerald-600',
    textColorClass: 'text-emerald-600',
    bgColorClass: 'bg-emerald-50'
  },
  {
    name: 'Energi Desa',
    status: 'Development',
    progress: 62,
    desc: 'Instalasi solar panel pintar pada fasilitas publik desa dan stasiun daya biomassa.',
    icon: Zap,
    colorClass: 'bg-amber-500',
    textColorClass: 'text-amber-500',
    bgColorClass: 'bg-amber-50'
  }
]

export default function VillageDataSection() {
  const [activeChartTab, setActiveChartTab] = useState('population')

  // Custom tooltips for Recharts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl border border-slate-950 text-xs shadow-xl font-medium">
          <p className="font-bold border-b border-white/10 pb-1 mb-1 font-poppins">{label}</p>
          {payload.map((item, idx) => (
            <p key={idx} className="flex items-center gap-2 mt-0.5">
              <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: item.color || item.fill }} />
              <span>{item.name}: {item.value.toLocaleString('id-ID')} {activeChartTab === 'waste' ? '%' : activeChartTab === 'economy' ? '%' : 'Jiwa'}</span>
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <section id="roadmap" className="bg-slate-50 py-20 font-inter text-left relative overflow-hidden">
      
      {/* Background decoration elements */}
      <div className="absolute top-1/2 left-0 w-[40rem] h-[40rem] bg-[#DCFCE7]/20 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-blue-50/50 rounded-full blur-3xl translate-x-1/3 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[3cm] relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4 font-poppins">
            <Activity className="w-3.5 h-3.5" />
            <span>Portal Data Cerdas</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight font-poppins">
            Dashboard Data Desa
          </h2>
          <p className="text-gray-500 text-sm sm:text-base font-semibold">
            Data dan Statistik Pengembangan Desa EcoSari Desa Sarimukti Secara Interaktif
          </p>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column — Interactive Recharts Panel (Col-span 7) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#166534]" />

            <div>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-gray-150 pb-4 mb-6">
                <div>
                  <h3 className="text-lg font-black text-slate-900 font-poppins">📊 Grafik Pembangunan</h3>
                  <p className="text-xs text-gray-500 font-semibold mt-0.5">Pilih tab di bawah untuk melihat statistik berkala.</p>
                </div>

                {/* Tab Navigation */}
                <div className="flex gap-1 bg-slate-100 p-1.5 rounded-xl border border-gray-200 w-fit shrink-0">
                  <button
                    onClick={() => setActiveChartTab('population')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
                      activeChartTab === 'population'
                        ? 'bg-[#166534] text-white shadow-sm'
                        : 'text-gray-500 hover:text-slate-900'
                    }`}
                  >
                    Kependudukan
                  </button>
                  <button
                    onClick={() => setActiveChartTab('waste')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
                      activeChartTab === 'waste'
                        ? 'bg-[#166534] text-white shadow-sm'
                        : 'text-gray-500 hover:text-slate-900'
                    }`}
                  >
                    Sampah
                  </button>
                  <button
                    onClick={() => setActiveChartTab('economy')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
                      activeChartTab === 'economy'
                        ? 'bg-[#166534] text-white shadow-sm'
                        : 'text-gray-500 hover:text-slate-900'
                    }`}
                  >
                    Ekonomi
                  </button>
                </div>
              </div>

              {/* Render Selected Recharts Chart */}
              <div className="w-full select-none" style={{ minHeight: '420px', height: '420px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  
                  {activeChartTab === 'population' && (
                    <BarChart data={populationData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                      <XAxis dataKey="year" stroke="#94A3B8" fontSize={13} fontWeight="bold" tickLine={false} dy={6} />
                      <YAxis stroke="#94A3B8" fontSize={12} fontWeight="bold" tickLine={false} width={55} tickFormatter={v => v.toLocaleString('id-ID')} />
                      <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(22,101,52,0.07)' }} />
                      <Legend verticalAlign="top" height={32} iconType="circle" wrapperStyle={{ fontSize: 12, fontWeight: 600 }} />
                      <Bar name="Pertumbuhan Penduduk (Jiwa)" dataKey="penduduk" fill="#166534" radius={[8, 8, 0, 0]} barSize={52} />
                    </BarChart>
                  )}

                  {activeChartTab === 'waste' && (
                    <PieChart>
                      <Pie
                        data={wasteData}
                        cx="50%"
                        cy="55%"
                        innerRadius={90}
                        outerRadius={140}
                        paddingAngle={4}
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        labelLine={true}
                      >
                        {wasteData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <Legend verticalAlign="top" height={32} iconType="circle" wrapperStyle={{ fontSize: 12, fontWeight: 600 }} />
                    </PieChart>
                  )}

                  {activeChartTab === 'economy' && (
                    <LineChart data={economyData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                      <XAxis dataKey="year" stroke="#94A3B8" fontSize={13} fontWeight="bold" tickLine={false} dy={6} />
                      <YAxis stroke="#94A3B8" fontSize={12} fontWeight="bold" tickLine={false} width={40} unit="%" />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend verticalAlign="top" height={32} iconType="circle" wrapperStyle={{ fontSize: 12, fontWeight: 600 }} />
                      <Line name="Sektor Pertanian (%)" type="monotone" dataKey="Pertanian" stroke="#166534" strokeWidth={3} dot={{ r: 5, fill: '#166534' }} activeDot={{ r: 8 }} />
                      <Line name="Sektor Industri (%)" type="monotone" dataKey="Industri" stroke="#F59E0B" strokeWidth={3} dot={{ r: 5, fill: '#F59E0B' }} activeDot={{ r: 8 }} />
                      <Line name="Sektor Jasa (%)" type="monotone" dataKey="Jasa" stroke="#3B82F6" strokeWidth={3} dot={{ r: 5, fill: '#3B82F6' }} activeDot={{ r: 8 }} />
                    </LineChart>
                  )}

                </ResponsiveContainer>
              </div>
            </div>
            
            <div className="mt-6 border-t border-gray-150 pt-4 flex justify-between items-center text-xs font-semibold text-gray-500">
              <span>Sumber Data: Kantor Desa Sarimukti 2024</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /> Terkoneksi Real-time</span>
            </div>
          </div>

          {/* Right Column — Program Monitoring Dashboard (Col-span 5) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-blue-600" />

            <div>
              <div className="flex items-center justify-between border-b border-gray-150 pb-4 mb-6">
                <div>
                  <h3 className="text-lg font-black text-slate-900 font-poppins">📋 Realisasi Program BUMDes</h3>
                  <p className="text-xs text-gray-500 font-semibold mt-0.5">Monitoring target pencapaian tahun berjalan.</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center border border-blue-150 shrink-0">
                  <Settings className="w-4 h-4 text-blue-600 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
              </div>

              {/* Programs Checklist and Progress Bars */}
              <div className="space-y-4">
                {monitoringPrograms.map((prog, idx) => {
                  const Icon = prog.icon
                  return (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-gray-200/80 rounded-2xl p-4 hover:scale-[1.02] hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-start gap-3.5 mb-2.5">
                        <div className={`w-10 h-10 rounded-xl ${prog.bgColorClass} flex items-center justify-center shrink-0 border border-current opacity-90`}>
                          <Icon className={`w-5 h-5 ${prog.textColorClass}`} />
                        </div>
                        <div className="w-full">
                          <div className="flex justify-between items-center">
                            <h4 className="font-extrabold text-sm text-slate-800 font-poppins">{prog.name}</h4>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                              prog.status === 'Completed'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                : 'bg-blue-100 text-blue-800 border border-blue-200'
                            }`}>
                              {prog.status}
                            </span>
                          </div>
                          <p className="text-[10px] leading-relaxed text-gray-500 font-semibold mt-0.5">
                            {prog.desc}
                          </p>
                        </div>
                      </div>

                      {/* Animated Progress Bar */}
                      <div>
                        <div className="flex justify-between items-center text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1.5 font-poppins">
                          <span>Target Pencapaian</span>
                          <span className={`${prog.textColorClass}`}>{prog.progress}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden border border-gray-300 shadow-inner">
                          <div
                            className={`h-full rounded-full transition-all duration-1000 ${prog.colorClass}`}
                            style={{ width: `${prog.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-gray-150 pt-4 flex justify-between items-center text-xs font-semibold text-gray-500">
              <span>Target RKPDesa 2026</span>
              <span>81% Selesai</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
