import React from 'react';
import { Activity, ClipboardList, Thermometer, Info } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
    currentStep: number;
    onLogoClick?: () => void;
    currentView?: 'wizard' | 'dashboard';
    onViewChange?: (view: 'wizard' | 'dashboard') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentStep, onLogoClick, currentView = 'wizard', onViewChange }) => {
    const steps = [
        { id: 1, name: 'Patient Info', icon: <ClipboardList className="w-5 h-5" /> },
        { id: 2, name: 'Symptoms & Labs', icon: <Activity className="w-5 h-5" /> },
        { id: 3, name: 'Ultrasound', icon: <Thermometer className="w-5 h-5" /> },
        { id: 4, name: 'Results', icon: <Info className="w-5 h-5" /> },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-10 shadow-sm">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div
                        className="flex items-center gap-3 cursor-pointer group hover:opacity-80 transition-opacity"
                        onClick={onLogoClick}
                    >
                        <div className="bg-blue-600 p-2 rounded-lg group-hover:shadow-md transition-all">
                            <Activity className="text-white w-6 h-6" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-800 tracking-tight group-hover:text-blue-600 transition-colors">PCOD/PCOS CDSS</h1>
                            <p className="text-xs text-slate-500 font-medium">Clinical Decision Support System</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-center">
                        <nav className="hidden md:flex bg-slate-100 p-1 rounded-xl mr-2">
                            <button
                                onClick={() => onViewChange?.('dashboard')}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${currentView === 'dashboard' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => onViewChange?.('wizard')}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${currentView === 'wizard' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            >
                                New Assessment
                            </button>
                        </nav>
                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
                            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                            Clinician Mode
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-5xl mx-auto w-full p-4 md:p-8">
                {/* Progress Bar */}
                {currentStep < 5 && (
                    <div className="mb-8 overflow-x-auto pb-2">
                        <div className="flex items-center justify-between min-w-[600px]">
                            {steps.map((step, idx) => (
                                <React.Fragment key={step.id}>
                                    <div className="flex flex-col items-center gap-2 group cursor-default">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all border-2 ${currentStep === step.id
                                            ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200 scale-110'
                                            : currentStep > step.id
                                                ? 'bg-emerald-500 border-emerald-500 text-white'
                                                : 'bg-white border-slate-200 text-slate-400'
                                            }`}>
                                            {currentStep > step.id ? (
                                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            ) : step.icon}
                                        </div>
                                        <span className={`text-xs font-bold uppercase tracking-wider ${currentStep === step.id ? 'text-blue-600' : 'text-slate-400'
                                            }`}>
                                            {step.name}
                                        </span>
                                    </div>
                                    {idx < steps.length - 1 && (
                                        <div className="flex-1 h-0.5 mx-4 mt-[-18px] bg-slate-200 relative">
                                            <div className={`absolute inset-0 bg-emerald-500 transition-all duration-500 ${currentStep > step.id ? 'w-full' : 'w-0'
                                                }`} />
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                )}

                {/* Card Content */}
                <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
                    {children}
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-slate-900 py-6 px-6 mt-auto">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm">
                    <div className="flex items-center gap-2">
                        <Info className="w-4 h-4" />
                        <span>Decision Support Only. Does not replace professional judgment.</span>
                    </div>
                    <div className="flex gap-6 italic">
                        <span>Model v0.1-dummy</span>
                        <span>GDPR/HIPAA Aligned</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
