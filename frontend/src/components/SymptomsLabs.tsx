import React from 'react';
import { Activity, Beaker, ChevronLeft } from 'lucide-react';

interface SymptomsLabsProps {
    data: any;
    updateData: (fields: any) => void;
    onNext: () => void;
    onBack: () => void;
}

const SymptomsLabs: React.FC<SymptomsLabsProps> = ({ data, updateData, onNext, onBack }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onNext();
    };

    return (
        <div className="p-8">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <Activity className="text-emerald-600 w-6 h-6" />
                    Symptoms & Biochemical Labs
                </h2>
                <p className="text-slate-500 mt-1">Enter clinical observations and laboratory test results.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
                {/* Menstrual Section */}
                <div className="space-y-6">
                    <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                        Menstrual Health
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <label className="text-sm font-semibold text-slate-700 block">Cycle Regularity</label>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => updateData({ is_regular_cycle: true })}
                                    className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${data.is_regular_cycle === true
                                            ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                                            : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                                        }`}
                                >
                                    Regular
                                </button>
                                <button
                                    type="button"
                                    onClick={() => updateData({ is_regular_cycle: false })}
                                    className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${data.is_regular_cycle === false
                                            ? 'bg-red-50 border-red-500 text-red-700'
                                            : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                                        }`}
                                >
                                    Irregular
                                </button>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 block">Average Cycle Length (days)</label>
                            <input
                                type="number"
                                required
                                value={data.cycle_length || ''}
                                onChange={(e) => updateData({ cycle_length: parseInt(e.target.value) })}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                                placeholder="e.g. 28"
                            />
                        </div>
                    </div>
                </div>

                {/* Clinical Symptoms */}
                <div className="space-y-6">
                    <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                        Clinical Observations
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
                        <div className="flex items-center justify-between md:flex-col md:items-start gap-4">
                            <div>
                                <span className="text-sm font-bold text-slate-700 block">Acne</span>
                                <span className="text-xs text-slate-400 block">Moderate to severe</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={data.acne}
                                    onChange={(e) => updateData({ acne: e.target.checked })}
                                />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between md:flex-col md:items-start gap-4">
                            <div>
                                <span className="text-sm font-bold text-slate-700 block">Alopecia</span>
                                <span className="text-xs text-slate-400 block">Scalp hair thinning</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={data.alopecia}
                                    onChange={(e) => updateData({ alopecia: e.target.checked })}
                                />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                            </label>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 block">Hirsutism Score (0-36)</label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range"
                                    min="0"
                                    max="36"
                                    value={data.hirsutism_score || 0}
                                    onChange={(e) => updateData({ hirsutism_score: parseInt(e.target.value) })}
                                    className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                                />
                                <span className="w-8 text-center font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-100">{data.hirsutism_score || 0}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Biochemical Labs */}
                <div className="space-y-6">
                    <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                        Biochemical Labs
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                <Beaker className="w-4 h-4 text-emerald-500" />
                                LH (mIU/mL)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={data.lh || ''}
                                onChange={(e) => updateData({ lh: parseFloat(e.target.value) })}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                                placeholder="e.g. 5.12"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                <Beaker className="w-4 h-4 text-emerald-500" />
                                FSH (mIU/mL)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={data.fsh || ''}
                                onChange={(e) => updateData({ fsh: parseFloat(e.target.value) })}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                                placeholder="e.g. 4.85"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                <Beaker className="w-4 h-4 text-emerald-500" />
                                Testosterone (ng/dL)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={data.total_testosterone || ''}
                                onChange={(e) => updateData({ total_testosterone: parseFloat(e.target.value) })}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                                placeholder="e.g. 32.5"
                            />
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex justify-between">
                    <button
                        type="button"
                        onClick={onBack}
                        className="px-6 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Back
                    </button>
                    <button
                        type="submit"
                        className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:shadow-xl transition-all flex items-center gap-2"
                    >
                        Continue to Ultrasound
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SymptomsLabs;
