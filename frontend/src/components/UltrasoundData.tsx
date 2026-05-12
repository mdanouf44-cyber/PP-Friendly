import React from 'react';
import { Camera, ChevronLeft, BrainCircuit } from 'lucide-react';

interface UltrasoundDataProps {
    data: any;
    updateData: (fields: any) => void;
    onNext: () => void;
    onBack: () => void;
    isPredicting: boolean;
}

const UltrasoundData: React.FC<UltrasoundDataProps> = ({ data, updateData, onNext, onBack, isPredicting }) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onNext();
    };

    return (
        <div className="p-8">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <Camera className="text-violet-600 w-6 h-6" />
                    Ultrasound Findings (Optional)
                </h2>
                <p className="text-slate-500 mt-1">Ovarian morphology and volume data from imaging reports.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
                <div className="bg-violet-50 rounded-2xl p-6 border border-violet-100 flex items-start gap-4">
                    <div className="bg-white p-2 rounded-lg shadow-sm">
                        <Camera className="text-violet-500 w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-sm font-bold text-violet-900 block">Note for Clinician</span>
                        <span className="text-xs text-violet-600 leading-relaxed block mt-1">
                            While imaging data provides strong confirmation, our model can still generate a probabilistic assessment
                            using only demographic and biochemical data.
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                        <div>
                            <span className="text-sm font-bold text-slate-700 block">PCOM Morphology</span>
                            <span className="text-xs text-slate-400 block">Polycystic Ovarian Morphology</span>
                        </div>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => updateData({ pcom_flag: true })}
                                className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${data.pcom_flag === true
                                        ? 'bg-violet-50 border-violet-500 text-violet-700'
                                        : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                                    }`}
                            >
                                Yes
                            </button>
                            <button
                                type="button"
                                onClick={() => updateData({ pcom_flag: false })}
                                className={`flex-1 py-3 rounded-xl border-2 font-bold transition-all ${data.pcom_flag === false
                                        ? 'bg-slate-100 border-slate-300 text-slate-600'
                                        : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'
                                    }`}
                            >
                                No
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2 pt-4">
                        <label className="text-sm font-semibold text-slate-700 block">Ovarian Volume (cm³)</label>
                        <input
                            type="number"
                            step="0.01"
                            value={data.ovarian_volume || ''}
                            onChange={(e) => updateData({ ovarian_volume: parseFloat(e.target.value) })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-violet-500 font-medium"
                            placeholder="e.g. 10.5"
                        />
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex justify-between items-center">
                    <button
                        type="button"
                        onClick={onBack}
                        className="px-6 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Back
                    </button>

                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={onNext}
                            className="text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors"
                            disabled={isPredicting}
                        >
                            Skip & Predict
                        </button>
                        <button
                            type="submit"
                            disabled={isPredicting}
                            className={`px-10 py-3 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-black transition-all flex items-center gap-3 ${isPredicting ? 'opacity-70 cursor-wait' : ''
                                }`}
                        >
                            {isPredicting ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    <BrainCircuit className="w-5 h-5" />
                                    Run Assessment
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default UltrasoundData;
