import React, { useEffect } from 'react';
import { User, Scale, Ruler } from 'lucide-react';

interface PatientIntakeProps {
    data: any;
    updateData: (fields: any) => void;
    onNext: () => void;
}

const PatientIntake: React.FC<PatientIntakeProps> = ({ data, updateData, onNext }) => {
    const calculateBMI = (w: number, h: number) => {
        if (!w || !h) return 0;
        const heightInMeters = h / 100;
        return parseFloat((w / (heightInMeters * heightInMeters)).toFixed(2));
    };

    useEffect(() => {
        const bmi = calculateBMI(data.weight, data.height);
        if (bmi !== data.bmi) {
            updateData({ bmi });
        }
    }, [data.weight, data.height]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onNext();
    };

    return (
        <div className="p-8">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <User className="text-blue-600 w-6 h-6" />
                    Patient Demographics
                </h2>
                <p className="text-slate-500 mt-1">Basic patient information for baseline risk assessment.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Age (years)</label>
                        <input
                            type="number"
                            required
                            min="10"
                            max="100"
                            value={data.age || ''}
                            onChange={(e) => updateData({ age: parseInt(e.target.value) })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium"
                            placeholder="e.g. 24"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                            <Ruler className="w-4 h-4 text-slate-400" />
                            Height (cm)
                        </label>
                        <input
                            type="number"
                            required
                            min="50"
                            max="250"
                            value={data.height || ''}
                            onChange={(e) => updateData({ height: parseFloat(e.target.value) })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium"
                            placeholder="e.g. 165"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                            <Scale className="w-4 h-4 text-slate-400" />
                            Weight (kg)
                        </label>
                        <input
                            type="number"
                            required
                            min="20"
                            max="300"
                            value={data.weight || ''}
                            onChange={(e) => updateData({ weight: parseFloat(e.target.value) })}
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-medium"
                            placeholder="e.g. 62"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Calculated BMI</label>
                        <div className="px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl text-blue-700 font-bold text-lg">
                            {data.bmi || '0.00'}
                            <span className="text-xs font-medium ml-2 text-blue-500 uppercase tracking-widest">kg/m²</span>
                        </div>
                    </div>
                </div>

                <div className="pt-8 flex justify-end">
                    <button
                        type="submit"
                        className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-xl transition-all flex items-center gap-2"
                    >
                        Continue to Symptoms
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PatientIntake;
