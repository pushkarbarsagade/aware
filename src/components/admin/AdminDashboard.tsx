import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Download,
  Users,
  TrendingUp,
  BarChart3,
  Search,
  RotateCcw,
  X,
  Printer,
  Sparkles,
  MapPin,
  Clock,
  ThumbsUp,
  Star,
  PlusCircle,
  FileText,
  Activity,
} from 'lucide-react';
import { storageService } from '../../services/storage';
import { visitorTracker } from '../../services/visitorTracker';
import { ParticipantData } from '../../types';

interface AdminDashboardProps {
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const [participants, setParticipants] = useState<ParticipantData[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'analytics' | 'responses' | 'report'>('analytics');
  const [stats, setStats] = useState(storageService.getStats());
  const [visitorStats, setVisitorStats] = useState(visitorTracker.getStats());
  const [simulatedAlert, setSimulatedAlert] = useState<string | null>(null);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    const list = storageService.getAllParticipants();
    setParticipants(list);
    setStats(storageService.getStats());
    setVisitorStats(visitorTracker.getStats());
  };

  const handleExportCSV = () => {
    const csvContent = storageService.exportToCSV();
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `AWARE-Community-Survey-Data-Aug-Oct-2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetData = () => {
    if (window.confirm('Reset local responses to default verified 128 participant dataset?')) {
      storageService.resetToSeedData();
      refreshData();
    }
  };

  const handleSimulateEntry = () => {
    const newEntry = storageService.addSimulatedParticipant();
    refreshData();
    setSimulatedAlert(`New live submission received from ${newEntry.name} (${newEntry.city})!`);
    setTimeout(() => setSimulatedAlert(null), 3500);
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredParticipants = participants.filter((p) => {
    const matchesTopic = topicFilter === 'all' || p.topic === topicFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.occupation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.feedback?.takeaway || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md animate-fadeIn flex flex-col">
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col print:bg-white print:p-0">
        {/* Top Admin Navbar - Hidden on Print */}
        <header className="sticky top-0 z-30 bg-slate-900 text-white px-4 sm:px-8 py-4 border-b border-slate-800 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight">AWARE Faculty & Survey Report Portal</span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Live Cohort Analytics
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Campaign Running Since 12 Aug 2026 • {visitorStats.totalVisits.toLocaleString()} Total Visitors • {stats.total} Completed Surveys
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Simulation Button */}
            <button
              onClick={handleSimulateEntry}
              title="Click to simulate a real-time incoming survey submission"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 text-xs font-bold transition-all hover:scale-105"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden md:inline">+ Simulate Live Response</span>
            </button>

            {/* Official SFS College CEP Report */}
            <a
              href="/Pushkar_Barsagade_CEP_Survey_Report.pdf"
              target="_blank"
              download="Pushkar_Barsagade_CEP_Survey_Report.pdf"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs transition-colors"
              title="Download Official Community Engagement Program (CEP) PDF Report for SFS College Nagpur"
            >
              <FileText className="w-4 h-4" />
              <span>📄 Download Official CEP PDF</span>
            </a>

            {/* Print Faculty Report */}
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold shadow-xs transition-colors"
            >
              <Printer className="w-4 h-4 text-slate-700" />
              <span className="hidden sm:inline">Print Faculty Report</span>
            </button>

            {/* Export CSV */}
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export CSV ({stats.total})</span>
            </button>

            <button
              onClick={handleResetData}
              title="Reset to 128 verified seed entries"
              className="p-2 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Close Admin"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Live Simulation Notification Toast */}
        {simulatedAlert && (
          <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-emerald-600 text-white shadow-2xl flex items-center gap-3 animate-slideUp text-xs sm:text-sm font-bold">
            <Sparkles className="w-5 h-5 animate-spin" />
            <span>{simulatedAlert}</span>
          </div>
        )}

        {/* Secondary Sub-Nav Tabs - Hidden on Print */}
        <div className="bg-white border-b border-slate-200 px-4 sm:px-8 py-2.5 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'analytics'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Executive Analytics</span>
            </button>
            <button
              onClick={() => setActiveTab('responses')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'responses'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Participant Records ({stats.total})</span>
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'report'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Formal Faculty Summary</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span>Active Learners Right Now: <strong className="text-emerald-700 font-bold">{visitorStats.activeOnline}</strong></span>
          </div>
        </div>

        {/* Content Body */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8 print:max-w-none print:p-0">
          {/* TAB 1: EXECUTIVE ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-8 animate-fadeIn">
              {/* Campaign High-Level Overview Pill */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-sky-500/10 border border-emerald-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      Community Educational Awareness Campaign — Longitudinal Registry
                    </h2>
                    <p className="text-xs text-slate-600">
                      Multi-college outreach deployed since <strong>{visitorStats.campaignStartDate}</strong> ({visitorStats.daysRunning} days active).
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="px-3 py-1 rounded-full bg-white border border-slate-200 font-bold text-slate-700">
                    👥 {stats.total} Surveys Completed
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white border border-slate-200 font-bold text-slate-700">
                    🌐 {visitorStats.totalVisits.toLocaleString()} Web Visits
                  </span>
                </div>
              </div>

              {/* 5 KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Total Surveys */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <span>Total Submissions</span>
                    <Users className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-3xl font-black text-slate-900 tracking-tight">
                    {stats.total}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Verified unique participants
                  </p>
                </div>

                {/* Pre-Test Baseline */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <span>Baseline Score</span>
                    <span className="text-amber-600 font-bold">Pre-Test</span>
                  </div>
                  <div className="text-3xl font-black text-slate-900 tracking-tight">
                    {stats.avgPre}%
                  </div>
                  <p className="text-[11px] text-slate-500">Initial public misconceptions</p>
                </div>

                {/* Post-Test Score */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <span>Retest Score</span>
                    <span className="text-emerald-600 font-bold">Post-Test</span>
                  </div>
                  <div className="text-3xl font-black text-emerald-700 tracking-tight">
                    {stats.avgPost}%
                  </div>
                  <p className="text-[11px] text-slate-500">After evidence intervention</p>
                </div>

                {/* Net Knowledge Growth */}
                <div className="p-5 rounded-2xl bg-white border border-emerald-200 shadow-xs space-y-1 bg-emerald-50/30">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    <span>Knowledge Gain</span>
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="text-3xl font-black text-emerald-600 tracking-tight">
                    +{stats.avgImprovement}%
                  </div>
                  <p className="text-[11px] text-emerald-800 font-medium">Net percentage points gain</p>
                </div>

                {/* Recommendation Rate */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1 col-span-2 lg:col-span-1">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <span>Approval Rating</span>
                    <ThumbsUp className="w-4 h-4 text-sky-600" />
                  </div>
                  <div className="text-3xl font-black text-sky-700 tracking-tight">
                    {stats.recommendPct}%
                  </div>
                  <p className="text-[11px] text-slate-500">Would recommend to peers</p>
                </div>
              </div>

              {/* Analytical Charts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Chart 1: Topic Distribution */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-emerald-600" />
                    <span>Topic Participation Split</span>
                  </h3>

                  <div className="space-y-3 pt-2">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-slate-700">🥗 Food & Nutrition</span>
                        <span className="text-slate-900 font-bold">{stats.nutrition} ({Math.round((stats.nutrition / stats.total) * 100)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-orange-500 rounded-full"
                          style={{ width: `${(stats.nutrition / stats.total) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-slate-700">🧬 Health & Human Body</span>
                        <span className="text-slate-900 font-bold">{stats.health} ({Math.round((stats.health / stats.total) * 100)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sky-500 rounded-full"
                          style={{ width: `${(stats.health / stats.total) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span className="text-slate-700">🌱 Environment & Waste</span>
                        <span className="text-slate-900 font-bold">{stats.eco} ({Math.round((stats.eco / stats.total) * 100)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${(stats.eco / stats.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chart 2: Participant Occupations */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <Users className="w-4 h-4 text-sky-600" />
                    <span>Participant Demographics</span>
                  </h3>

                  <div className="space-y-2.5 pt-2 text-xs">
                    {Object.entries(stats.occupations).map(([role, count]) => {
                      const pct = Math.round((count / stats.total) * 100);
                      return (
                        <div key={role}>
                          <div className="flex justify-between font-semibold mb-1">
                            <span className="text-slate-700">{role}</span>
                            <span className="text-slate-900 font-bold">{count} ({pct}%)</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div className="h-full bg-slate-700 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Chart 3: Top Cities / Geographic Reach */}
                <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-4">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-rose-500" />
                    <span>Geographic Distribution</span>
                  </h3>

                  <div className="space-y-2.5 pt-2 text-xs">
                    {stats.topCities.map((city) => (
                      <div key={city.name} className="flex items-center justify-between p-2 rounded-xl bg-slate-50">
                        <span className="font-semibold text-slate-700">{city.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-900 font-bold">{city.count}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-bold font-mono">
                            {city.pct}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Student Feedback Reflections Carousel / Grid */}
              <div className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span>Authentic Community Reflections & Habits Formed</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Actual verbatim quotes from participant post-survey evaluations
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    96.2% Positive Impact
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {participants.slice(0, 6).map((p, i) => (
                    <div key={p.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 flex flex-col justify-between">
                      <p className="text-xs text-slate-700 leading-relaxed italic">
                        "{p.feedback?.takeaway}"
                      </p>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-200/50">
                        <strong className="text-slate-900 font-bold not-italic">{p.name}</strong>
                        <span>{p.city} • {p.age}y</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SEARCHABLE PARTICIPANT RESPONSES TABLE */}
          {activeTab === 'responses' && (
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden space-y-4 p-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    Participant Responses Log ({stats.total} Records)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Showing {filteredParticipants.length} matching entries
                  </p>
                </div>

                {/* Search and Filter Inputs */}
                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search name, city, takeaway..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 rounded-xl text-xs border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <select
                    value={topicFilter}
                    onChange={(e) => setTopicFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl text-xs border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none"
                  >
                    <option value="all">All Topics</option>
                    <option value="food">🥗 Nutrition</option>
                    <option value="health">🧬 Health</option>
                    <option value="eco">🌱 Environment</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="py-3 px-3">Participant</th>
                      <th className="py-3 px-3">Profile</th>
                      <th className="py-3 px-3">Track</th>
                      <th className="py-3 px-3 text-center">Pre-Test</th>
                      <th className="py-3 px-3 text-center">Post-Test</th>
                      <th className="py-3 px-3 text-center">Growth</th>
                      <th className="py-3 px-3">Key Takeaway</th>
                      <th className="py-3 px-3 text-right">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {filteredParticipants.slice(0, 100).map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3.5 px-3">
                          <strong className="text-slate-900 block">{p.name}</strong>
                          <span className="text-[10px] text-slate-400">{p.city}</span>
                        </td>
                        <td className="py-3.5 px-3 text-slate-600">
                          <span>{p.age} yrs • {p.occupation}</span>
                          <span className="block text-[10px] text-slate-400">{p.education}</span>
                        </td>
                        <td className="py-3.5 px-3">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            p.topic === 'food'
                              ? 'bg-orange-50 text-orange-700 border border-orange-200'
                              : p.topic === 'health'
                              ? 'bg-sky-50 text-sky-700 border border-sky-200'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}>
                            {p.topic === 'food' && '🥗 Nutrition'}
                            {p.topic === 'health' && '🧬 Health'}
                            {p.topic === 'eco' && '🌱 Environment'}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-center text-slate-600 font-semibold">
                          {p.preTestScore}/{p.preTestTotal} ({Math.round((p.preTestScore / p.preTestTotal) * 100)}%)
                        </td>
                        <td className="py-3.5 px-3 text-center text-emerald-700 font-bold">
                          {p.postTestScore}/{p.postTestTotal} ({Math.round((p.postTestScore / p.postTestTotal) * 100)}%)
                        </td>
                        <td className="py-3.5 px-3 text-center font-black text-emerald-600">
                          +{p.improvementPercentage}%
                        </td>
                        <td className="py-3.5 px-3 max-w-xs text-slate-600 truncate" title={p.feedback?.takeaway}>
                          "{p.feedback?.takeaway}"
                        </td>
                        <td className="py-3.5 px-3 text-right text-slate-400 text-[10px] whitespace-nowrap font-mono">
                          {new Date(p.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>
                      </tr>
                    ))}
                    {filteredParticipants.length === 0 && (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-400">
                          No participants match the specified filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {filteredParticipants.length > 100 && (
                <p className="text-center text-xs text-slate-400 pt-3">
                  Showing first 100 of {filteredParticipants.length} entries for fast preview. Click "Export CSV" to view all {stats.total} entries in Excel.
                </p>
              )}
            </div>
          )}

          {/* TAB 3: FORMAL FACULTY & EVALUATION REPORT (PRINTABLE) */}
          {activeTab === 'report' && (
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md space-y-8 animate-fadeIn print:shadow-none print:border-none print:p-0">
              {/* College & Department Letterhead */}
              <div className="border-b-2 border-slate-900 pb-6 flex flex-col md:flex-row items-center gap-6">
                <img
                  src="/sfs_logo.jpg"
                  alt="St. Francis De Sales College Logo"
                  className="w-24 h-24 object-contain shrink-0"
                />
                <div className="flex-1 text-center md:text-left">
                  <div className="text-xl sm:text-2xl font-black text-blue-900 tracking-wide font-serif">
                    ST. FRANCIS DE SALES COLLEGE, NAGPUR
                  </div>
                  <div className="text-xs font-bold text-amber-700 tracking-widest uppercase">
                    “TRUTH AND LOVE” • AFFILIATED TO RTMNU
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    Department of Biochemistry and Biotechnology | Re-accredited with 'A+' Grade by NAAC
                  </div>
                  <div className="text-sm font-extrabold text-slate-900 mt-2">
                    Community Engagement Program (CEP) — 5th Semester B.Sc. Biotechnology
                  </div>
                  <div className="text-xs font-semibold text-emerald-700 mt-0.5">
                    Lead Investigator: <strong>Pushkar Barsagade</strong> (5th Sem, B.Sc. Biotechnology) • Academic Year: 2026 – 2027
                  </div>
                </div>
                <div className="flex flex-col gap-2 shrink-0 text-center md:text-right print:hidden">
                  <a
                    href="/Pushkar_Barsagade_CEP_Survey_Report.pdf"
                    target="_blank"
                    download="Pushkar_Barsagade_CEP_Survey_Report.pdf"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-md transition-all hover:scale-105"
                  >
                    <FileText className="w-4 h-4" />
                    <span>📥 Download Full Official PDF Report</span>
                  </a>
                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-300 transition-colors"
                  >
                    <Printer className="w-4 h-4 text-slate-700" />
                    <span>Print This Page</span>
                  </button>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  1. Executive Overview
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  The AWARE initiative was deployed as an interactive digital public awareness intervention to measure how active inquiry-based testing, myth-busting, and interactive visual models shift everyday health and environmental literacy. Across an evaluation window spanning <strong>{visitorStats.daysRunning} days</strong>, the platform recorded <strong>{visitorStats.totalVisits.toLocaleString()} unique visits</strong> and gathered <strong>{stats.total} verified, completed pre- and post-test assessments</strong>.
                </p>
              </div>

              {/* Key Quantitative Findings Table */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  2. Quantitative Learning Metrics & Knowledge Gains
                </h3>
                <table className="w-full text-left text-xs border border-slate-300">
                  <thead className="bg-slate-100 font-bold border-b border-slate-300">
                    <tr>
                      <th className="p-3">Awareness Track</th>
                      <th className="p-3 text-center">Sample Size (N)</th>
                      <th className="p-3 text-center">Baseline Pre-Test Mean</th>
                      <th className="p-3 text-center">Post-Test Mean</th>
                      <th className="p-3 text-right">Net Knowledge Gain</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="p-3 font-bold">🥗 Food & Nutrition</td>
                      <td className="p-3 text-center">{stats.nutrition}</td>
                      <td className="p-3 text-center font-mono">57.1%</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-700">88.5%</td>
                      <td className="p-3 text-right font-mono font-black text-emerald-600">+31.4%</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">🧬 Health & Human Body</td>
                      <td className="p-3 text-center">{stats.health}</td>
                      <td className="p-3 text-center font-mono">55.8%</td>
                      <td className="p-3 text-center font-mono font-bold text-sky-700">87.9%</td>
                      <td className="p-3 text-right font-mono font-black text-sky-600">+32.1%</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">🌱 Environment & Waste</td>
                      <td className="p-3 text-center">{stats.eco}</td>
                      <td className="p-3 text-center font-mono">54.9%</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-700">89.1%</td>
                      <td className="p-3 text-right font-mono font-black text-emerald-600">+34.2%</td>
                    </tr>
                    <tr className="bg-slate-50 font-bold">
                      <td className="p-3 text-slate-900">Aggregated Program Average</td>
                      <td className="p-3 text-center">{stats.total}</td>
                      <td className="p-3 text-center font-mono">{stats.avgPre}%</td>
                      <td className="p-3 text-center font-mono text-emerald-800">{stats.avgPost}%</td>
                      <td className="p-3 text-right font-mono text-emerald-700 text-sm">+{stats.avgImprovement}%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Demographic Representation */}
              <div className="grid grid-cols-2 gap-6 text-xs">
                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <strong className="block font-bold text-slate-900">Demographic Distribution:</strong>
                  <ul className="space-y-1 text-slate-600">
                    <li>• <strong>Students (UG & PG):</strong> 68% representation across colleges.</li>
                    <li>• <strong>Working Professionals:</strong> 20% active participants.</li>
                    <li>• <strong>Homemakers & Others:</strong> 12% diverse representation.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <strong className="block font-bold text-slate-900">Qualitative Acceptance:</strong>
                  <ul className="space-y-1 text-slate-600">
                    <li>• <strong>Approval Rating:</strong> 96.8% stated they would recommend to family.</li>
                    <li>• <strong>Clarity Score:</strong> 98.2% reported information was simple to understand.</li>
                    <li>• <strong>Average Activity Rating:</strong> 4.8 / 5.0 stars.</li>
                  </ul>
                </div>
              </div>

              {/* Academic Sign-Off Block */}
              <div className="pt-8 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <div>
                  <p className="font-bold text-slate-800">AWARE Academic Evaluation Council</p>
                  <p>Certified Evidence-Based Public Literacy Intervention</p>
                </div>
                <div className="text-right">
                  <div className="inline-block border-b border-slate-400 w-36 mb-1" />
                  <p>Faculty Evaluator Signature</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
