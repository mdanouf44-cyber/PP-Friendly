import React, { useEffect, useState } from 'react';
import { Users, AlertCircle, Clock, ChevronRight, BarChart3, TrendingUp, Activity, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { buildApiUrl } from '../lib/api';

interface DashboardOverviewProps {
    token: string | null;
    onViewPrediction: (id: string) => void;
    onStartAssessment: () => void;
}

const DashboardOverview: React.FC<DashboardOverviewProps> = ({ token, onViewPrediction, onStartAssessment }) => {
    const [summary, setSummary] = useState<any>(null);
    const [history, setHistory] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [summaryRes, historyRes] = await Promise.all([
                    fetch(buildApiUrl('/dashboard/summary')),
                    fetch(buildApiUrl('/dashboard/history'))
                ]);

                if (summaryRes.ok && historyRes.ok) {
                    setSummary(await summaryRes.json());
                    setHistory(await historyRes.json());
                }
            } catch (error) {
                console.error('Failed to fetch dashboard data', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [token]);

    if (isLoading) return <div className="p-20 text-center text-slate-400 font-medium">Loading Clinical Data...</div>;

    const chartData = summary ? Object.keys(summary.risk_distribution).map(level => ({
        name: level,
        value: summary.risk_distribution[level]
    })) : [];

    return (
        <div className="p-8 space-y-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">Clinical Overview</h2>
                    <p className="text-slate-500 font-medium">Monitoring PCOS prevalence and assessment trends.</p>
                </div>
                <button
                    onClick={onStartAssessment}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 hover:shadow-xl transition-all group"
                >
                    <Activity className="w-5 h-5" />
                    New Assessment
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            {/* KPI Grill */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card-premium flex items-center gap-5">
                    <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
                        <Users className="w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Patients</span>
                        <h4 className="text-2xl font-black text-slate-800">{summary?.total_patients || 0}</h4>
                    </div>
                </div>

                <div className="card-premium flex items-center gap-5 border-l-4 border-l-red-500">
                    <div className="p-4 bg-red-50 rounded-2xl text-red-600">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">High risk alerts</span>
                        <h4 className="text-2xl font-black text-slate-800">{summary?.risk_distribution['High'] || 0}</h4>
                    </div>
                </div>

                <div className="card-premium flex items-center gap-5">
                    <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-600">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Assessments</span>
                        <h4 className="text-2xl font-black text-slate-800">{summary?.total_assessments || 0}</h4>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Risk Distribution Chart */}
                <div className="card-premium">
                    <div className="flex items-center gap-2 mb-8">
                        <BarChart3 className="w-5 h-5 text-slate-400" />
                        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Risk Distribution</h3>
                    </div>
                    <div className="h-64 mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ fill: '#f8fafc' }}
                                />
                                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                                    {chartData.map((entry, index) => (
                                        <Cell
                                            key={`cell-${index}`}
                                            fill={entry.name === 'High' ? '#ef4444' : entry.name === 'Moderate' ? '#f59e0b' : '#10b981'}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Assessments */}
                <div className="card-premium flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-slate-400" />
                            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Recent Activity</h3>
                        </div>
                    </div>
                    <div className="flex-1 space-y-4">
                        {history.length === 0 ? (
                            <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">No records found.</div>
                        ) : (
                            history.map((record) => (
                                <div key={record.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200 group">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-3 h-3 rounded-full ${record.risk_level === 'High' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' :
                                            record.risk_level === 'Moderate' ? 'bg-amber-500' : 'bg-emerald-500'
                                            }`} />
                                        <div>
                                            <div className="text-sm font-bold text-slate-700">Patient #{record.id.slice(0, 5)}</div>
                                            <div className="text-[10px] font-bold text-slate-400 uppercase">{new Date(record.created_at).toLocaleDateString()} • Age {record.patient_age}</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => onViewPrediction(record.id)}
                                        className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                                        title="View Detail"
                                    >
                                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
