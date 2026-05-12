import { useState } from 'react';
import Layout from './components/Layout';
import PatientIntake from './components/PatientIntake';
import SymptomsLabs from './components/SymptomsLabs';
import UltrasoundData from './components/UltrasoundData';
import ResultsDashboard from './components/ResultsDashboard';
import DashboardOverview from './components/DashboardOverview';
import { buildApiUrl } from './lib/api';

function App() {
    const [view, setView] = useState<'wizard' | 'dashboard'>('dashboard');
    const [step, setStep] = useState(1);
    const [isPredicting, setIsPredicting] = useState(false);
    const [prediction, setPrediction] = useState<any>(null);
    const [formData, setFormData] = useState({
        age: 0,
        height: 0,
        weight: 0,
        bmi: 0,
        cycle_length: 0,
        is_regular_cycle: true,
        hirsutism_score: 0,
        acne: false,
        alopecia: false,
        lh: 0,
        fsh: 0,
        total_testosterone: 0,
        pcom_flag: false,
        ovarian_volume: 0,
    });

    const updateFormData = (fields: any) => {
        setFormData((prev) => ({ ...prev, ...fields }));
    };

    const handleNext = () => setStep((prev) => prev + 1);
    const handleBack = () => setStep((prev) => prev - 1);

    const runPrediction = async () => {
        setIsPredicting(true);
        try {
            const response = await fetch(buildApiUrl('/predict/'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error('Prediction failed');
            }

            const result = await response.json();
            setPrediction(result);
            setStep(4);
        } catch (error: any) {
            console.error('Error:', error);
            alert(error.message || 'Failed to connect to the diagnostic engine. Please ensure the backend is running.');
        } finally {
            setIsPredicting(false);
        }
    };

    const fetchSelectedPrediction = async (id: string) => {
        try {
            const response = await fetch(buildApiUrl(`/predict/${id}`));
            if (response.ok) {
                const data = await response.json();
                setPrediction(data);
                setView('wizard');
                setStep(4);
            }
        } catch (error) {
            console.error('Failed to fetch prediction details', error);
        }
    };

    const resetAssessment = () => {
        setStep(1);
        setPrediction(null);
        setFormData({
            age: 0,
            height: 0,
            weight: 0,
            bmi: 0,
            cycle_length: 0,
            is_regular_cycle: true,
            hirsutism_score: 0,
            acne: false,
            alopecia: false,
            lh: 0,
            fsh: 0,
            total_testosterone: 0,
            pcom_flag: false,
            ovarian_volume: 0,
        });
    };

    return (
        <Layout
            currentStep={step}
            onLogoClick={() => { setView('wizard'); resetAssessment(); }}
            currentView={view}
            onViewChange={setView}
        >
            {view === 'dashboard' ? (
                <DashboardOverview
                    token={null}
                    onViewPrediction={fetchSelectedPrediction}
                    onStartAssessment={() => { setView('wizard'); resetAssessment(); }}
                />
            ) : (
                <>
                    {step === 1 && (
                        <PatientIntake
                            data={formData}
                            updateData={updateFormData}
                            onNext={handleNext}
                        />
                    )}
                    {step === 2 && (
                        <SymptomsLabs
                            data={formData}
                            updateData={updateFormData}
                            onNext={handleNext}
                            onBack={handleBack}
                        />
                    )}
                    {step === 3 && (
                        <UltrasoundData
                            data={formData}
                            updateData={updateFormData}
                            onNext={runPrediction}
                            onBack={handleBack}
                            isPredicting={isPredicting}
                        />
                    )}
                    {step === 4 && (
                        <ResultsDashboard
                            prediction={prediction}
                            onReset={resetAssessment}
                        />
                    )}
                </>
            )}
        </Layout>
    );
}

export default App;
