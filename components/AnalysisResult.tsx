import React from 'react';
import { AgroAnalysis } from '../types';
import { LeafIcon, CheckCircleIcon, BeakerIcon } from './Icons';

interface AnalysisResultProps {
  analysis: AgroAnalysis;
  onReset: () => void;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ analysis, onReset }) => {
  const isHealthy = analysis.health_status === 'Healthy';
  const statusColor = isHealthy ? 'text-green-700 bg-green-50' : analysis.health_status === 'Diseased' ? 'text-red-700 bg-red-50' : 'text-yellow-700 bg-yellow-50';
  const statusBorder = isHealthy ? 'border-green-200' : analysis.health_status === 'Diseased' ? 'border-red-200' : 'border-yellow-200';

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Header Card */}
      <div className={`p-6 rounded-2xl border ${statusBorder} ${statusColor} shadow-sm`}>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${statusBorder} bg-white bg-opacity-60`}>
                {analysis.health_status}
              </span>
              <span className="text-sm opacity-75">Confidence: {analysis.confidence_score}%</span>
            </div>
            <h2 className="text-3xl font-bold mb-1">{analysis.disease_name}</h2>
            <p className="opacity-90 leading-relaxed">{analysis.description}</p>
          </div>
          <div className={`p-3 rounded-full bg-white bg-opacity-40`}>
             <LeafIcon className={`w-8 h-8 ${isHealthy ? 'text-green-600' : 'text-red-500'}`} />
          </div>
        </div>
      </div>

      {!isHealthy && (
        <>
           {/* Symptoms */}
           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-orange-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
              </svg>
              Symptoms Detected
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {analysis.symptoms.map((symptom, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-600">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-orange-400 flex-shrink-0" />
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recovery Plan */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CheckCircleIcon className="text-blue-500" />
              Recovery Plan
            </h3>
            <div className="space-y-4">
              {analysis.recovery_steps.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <p className="text-slate-600 mt-1">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fertilizers */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100 shadow-sm">
            <h3 className="text-xl font-bold text-emerald-800 mb-4 flex items-center gap-2">
              <BeakerIcon className="text-emerald-600" />
              Recommended Treatment & Fertilizers
            </h3>
            <ul className="space-y-3">
              {analysis.recommended_fertilizers.map((fert, idx) => (
                <li key={idx} className="flex items-center gap-3 bg-white p-3 rounded-lg border border-emerald-100 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-emerald-900 font-medium">{fert}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {/* Prevention (Always show) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Prevention Tips</h3>
        <ul className="list-disc list-inside space-y-2 text-slate-600">
          {analysis.prevention_tips.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      </div>

      <div className="pt-6 pb-20 flex justify-center">
        <button
          onClick={onReset}
          className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-slate-800 transition-colors flex items-center gap-2"
        >
          Analyze Another Plant
        </button>
      </div>
    </div>
  );
};

export default AnalysisResult;
