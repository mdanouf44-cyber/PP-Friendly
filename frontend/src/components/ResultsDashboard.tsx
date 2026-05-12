import React from 'react';
import { ShieldCheck, ArrowRight, TrendingUp, AlertTriangle, RefreshCw } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface ResultsDashboardProps {
    prediction: any;
    onReset: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ prediction, onReset }) => {
    if (!prediction) return null;

    const data = [
        { name: 'Risk', value: prediction.risk_score * 100 },
        { name: 'Safe', value: 100 - (prediction.risk_score * 100) },
    ];

    const COLORS = [
        prediction.risk_level === 'High' ? '#ef4444' : prediction.risk_level === 'Moderate' ? '#f59e0b' : '#10b981',
        '#f1f5f9'
    ];

    return (
        <div className="p-0 flex flex-col md:flex-row">
            {/* Left Panel: Circular Risk Gauge */}
            <div className="w-full md:w-1/3 bg-slate-900 p-8 text-white flex flex-col items-center justify-center border-r border-slate-800">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">PCOS Risk Probability</h3>

                <div className="relative w-48 h-48 mb-8">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={0}
                                dataKey="value"
                                startAngle={90}
                                endAngle={450}
                            >
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-extrabold tracking-tighter">
                            {(prediction.risk_score * 100).toFixed(0)}%
                        </span>
                        <span className={`text-[10px] font-black uppercase tracking-tighter px-2 py-0.5 rounded ${prediction.risk_level === 'High' ? 'bg-red-500 text-white' :
                            prediction.risk_level === 'Moderate' ? 'bg-amber-500 text-white' :
                                'bg-emerald-500 text-white'
                            }`}>
                            {prediction.risk_level} Risk
                        </span>
                    </div>
                </div>

                <div className="text-center space-y-2">
                    <div className="flex items-center gap-2 justify-center text-slate-400">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="text-xs">Model Version: {prediction.model_version}</span>
                    </div>
                    <button
                        onClick={onReset}
                        className="mt-4 flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                        <RefreshCw className="w-4 h-4" />
                        Start New Assessment
                    </button>
                </div>
            </div>

            {/* Right Panel: Feature Contributions & Recommendations */}
            <div className="flex-1 p-8 space-y-10">
                {/* SHAP Explainability */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <TrendingUp className="text-blue-600 w-5 h-5" />
                            Key Contributing Factors
                        </h3>
                        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded font-bold uppercase">SHAP Local Explanation</span>
                    </div>

                    <div className="space-y-4">
                        {prediction.top_factors.map((factor: any, idx: number) => (
                            <div key={idx} className="group">
                                <div className="flex justify-between items-end mb-1">
                                    <span className="text-sm font-bold text-slate-700">{factor.feature}</span>
                                    <span className="text-xs font-mono text-slate-400">Impact: +{factor.impact.toFixed(2)}</span>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-1000 delay-300 ${prediction.risk_level === 'High' ? 'bg-red-500' : 'bg-blue-500'
                                            }`}
                                        style={{ width: `${factor.impact * 100}%` }}
                                    ></div>
                                </div>
                                <p className="text-xs text-slate-500 mt-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity">
                                    {factor.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Clinical Next Steps */}
                <section className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 space-y-4">
                    <h3 className="text-sm font-black text-blue-900 uppercase tracking-widest flex items-center gap-2">
                        Clinical Recommendation
                    </h3>
                    <p className="text-blue-800 font-medium leading-relaxed">
                        {prediction.recommendation}
                    </p>
                    <ul className="space-y-2 pt-2">
                        <li className="flex items-start gap-3 text-xs text-blue-600 font-medium">
                            <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                            Request Fasting Glucose & Insulin levels for metabolic profiling.
                        </li>
                        <li className="flex items-start gap-3 text-xs text-blue-600 font-medium">
                            <ArrowRight className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                            Review lifestyle history if BMI &gt; 25.
                        </li>
                    </ul>
                </section>

                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-3">
                    <AlertTriangle className="text-amber-500 w-5 h-5 shrink-0 mt-0.5" />
                    <p className="text-[10px] text-amber-800 leading-normal">
                        <strong>Disclaimer:</strong> This automated analysis is based on a statistical model and is intended to support, not replace, diagnostic decisions by qualified healthcare professionals. Accuracy may vary based on laboratory standardization.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ResultsDashboard;
