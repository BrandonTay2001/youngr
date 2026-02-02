interface ProgressBarProps {
    progress: number;
    currentStep: number;
    totalSteps: number;
}

export function ProgressBar({ progress, currentStep, totalSteps }: ProgressBarProps) {
    return (
        <div className="bg-white px-6 py-3">
            <div className="max-w-2xl mx-auto">
                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <p className="text-xs text-gray-500 mt-2">Step {currentStep} of {totalSteps}</p>
            </div>
        </div>
    );
}
