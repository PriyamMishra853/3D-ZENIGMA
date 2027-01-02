import React, { useEffect, useState } from 'react';
import {
  X,
  PhoneCall,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Lock,
  Info,
} from 'lucide-react';
import { ServiceId, SERVICE_SCENES } from '../../data/sancharData';

interface GuidedFormModalProps {
  serviceId: ServiceId | null;
  onClose: () => void;
}

export const GuidedFormModal: React.FC<GuidedFormModalProps> = ({ serviceId, onClose }) => {
  const service = SERVICE_SCENES.find((s) => s.id === serviceId);
  const [step, setStep] = useState<'safety' | 'details' | 'otp' | 'review' | 'done'>(
    serviceId === 'chakshu-fraud' || serviceId === 'ricwin-intl' ? 'safety' : 'details'
  );
  const [mobile, setMobile] = useState('9876543210');
  const [suspect, setSuspect] = useState('');
  const [details, setDetails] = useState('');
  const [otp, setOtp] = useState('482910');
  const [requestId, setRequestId] = useState('');

  // Reset to mandatory red 1930 safety fork whenever Chakshu Fraud or RICWIN opens
  useEffect(() => {
    if (!serviceId) return;
    setStep(serviceId === 'chakshu-fraud' || serviceId === 'ricwin-intl' ? 'safety' : 'details');
    setSuspect('');
    setDetails('');
    setRequestId('');
  }, [serviceId]);

  if (!service) return null;

  const generateId = () => {
    const num = Math.floor(1000000 + Math.random() * 8999999);
    const prefix =
      service.id === 'ceir-block'
        ? 'CEIR'
        : service.id === 'chakshu-fraud'
        ? 'CHK'
        : service.id === 'tafcop-sim'
        ? 'TAF'
        : 'SS';
    setRequestId(`${prefix}-2026-${num}`);
    setStep('done');
  };

  const stepIndex =
    step === 'details' ? 1 : step === 'otp' ? 2 : step === 'review' ? 3 : step === 'done' ? 4 : 0;

  return (
    <div className="fixed inset-0 z-[85] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#071533]/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#D8E0EE] overflow-hidden max-h-[92vh] flex flex-col">
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#0B1F4D] text-white flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-[#F59E0B] font-bold">
              Interactive Prototype Flow · Demo Only
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold leading-tight">{service.shortTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ss-touch-target w-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
            aria-label="Close guided form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper */}
        {step !== 'safety' && (
          <div className="px-6 py-3 bg-[#F7F9FC] border-b border-[#D8E0EE] grid grid-cols-4 gap-2 text-xs font-bold">
            {[
              { idx: 1, label: '1 Details' },
              { idx: 2, label: '2 Verify OTP' },
              { idx: 3, label: '3 Review' },
              { idx: 4, label: 'Done + ID' },
            ].map((s) => (
              <div
                key={s.idx}
                className={`text-center py-1.5 rounded-lg transition-colors ${
                  stepIndex === s.idx
                    ? 'bg-[#1457D9] text-white'
                    : stepIndex > s.idx
                    ? 'bg-[#DCFCE7] text-[#15803D]'
                    : 'bg-white text-[#64748B] border border-[#D8E0EE]'
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>
        )}

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          {step === 'safety' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#FEE2E2] border-2 border-[#B91C1C] flex items-start gap-3">
                <AlertTriangle className="w-7 h-7 text-[#B91C1C] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xl font-extrabold text-[#991B1B]">
                    Have you already lost money?
                  </h3>
                  <p className="text-sm text-[#7F1D1D] mt-1">
                    If money was already deducted or transferred, do NOT wait to fill a Chakshu form. Call the national cybercrime helpline immediately to freeze the transaction.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href="tel:1930"
                  className="ss-touch-target p-4 rounded-2xl bg-[#B91C1C] text-white font-extrabold flex items-center justify-center gap-2 hover:bg-[#991B1B] transition-colors"
                >
                  <PhoneCall className="w-5 h-5" />
                  Yes — Call 1930 Now
                </a>
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="ss-touch-target p-4 rounded-2xl bg-[#1457D9] text-white font-extrabold flex items-center justify-center gap-2 hover:bg-[#0F46B3] transition-colors"
                >
                  No, I am reporting early
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {step === 'details' && (
            <div className="space-y-4">
              <p className="text-sm text-[#475569]">{service.description}</p>
              <div>
                <label className="block text-sm font-bold text-[#0B1F4D] mb-1">
                  Your Mobile Number (for OTP verification)
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full ss-touch-target px-4 rounded-xl border border-[#CBD5E1] font-mono-tech text-base focus:border-[#1457D9]"
                  placeholder="10-digit mobile number"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0B1F4D] mb-1">
                  {service.id === 'imei-kym'
                    ? '15-Digit IMEI Number (*#06#)'
                    : service.id === 'wireline-isp'
                    ? '6-Digit PIN Code or Area Name'
                    : service.id === 'trusted-contacts'
                    ? 'Bank or Institution Name'
                    : 'Suspect Number / IMEI / Reference'}
                </label>
                <input
                  type="text"
                  value={suspect}
                  onChange={(e) => setSuspect(e.target.value)}
                  className="w-full ss-touch-target px-4 rounded-xl border border-[#CBD5E1] text-base focus:border-[#1457D9]"
                  placeholder={
                    service.id === 'imei-kym'
                      ? 'e.g. 354892109482716'
                      : service.id === 'wireline-isp'
                      ? 'e.g. 247667 (Roorkee)'
                      : service.id === 'trusted-contacts'
                      ? 'e.g. State Bank of India'
                      : 'e.g. +91 98XXXXXXXX'
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0B1F4D] mb-1">
                  What happened? (Short note)
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-[#CBD5E1] text-base focus:border-[#1457D9]"
                  placeholder="Example: Caller claimed bank KYC expired and asked for OTP..."
                />
              </div>

              <div className="p-3 rounded-xl bg-[#FEF3C7] text-[#92400E] text-xs font-semibold flex items-center gap-2">
                <Lock className="w-4 h-4 shrink-0" />
                Never share your banking OTP, password, Aadhaar, or PIN in any description box.
              </div>
            </div>
          )}

          {step === 'otp' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#EBF2FF] border border-[#1457D9]/25 text-sm text-[#0B1F4D]">
                <div className="font-bold">Demo OTP sent to +91 {mobile}</div>
                <div className="text-xs text-[#475569] mt-0.5">
                  This is a frontend UX prototype — use the pre-filled demo OTP below to preview the complete flow.
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#0B1F4D] mb-1">Enter 6-Digit OTP</label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full ss-touch-target px-4 rounded-xl border border-[#CBD5E1] font-mono-tech text-2xl tracking-[0.4em] text-center"
                />
              </div>
            </div>
          )}

          {step === 'review' && (
            <div className="space-y-4">
              <h3 className="text-lg font-extrabold text-[#0B1F4D]">Review before submitting</h3>
              <div className="rounded-2xl border border-[#D8E0EE] divide-y divide-[#D8E0EE] text-sm">
                <div className="p-3.5 flex justify-between gap-4">
                  <span className="text-[#475569]">Service</span>
                  <span className="font-bold text-[#0B1F4D] text-right">{service.shortTitle}</span>
                </div>
                <div className="p-3.5 flex justify-between gap-4">
                  <span className="text-[#475569]">Verified Mobile</span>
                  <span className="font-mono-tech font-bold text-[#0B1F4D]">+91 {mobile}</span>
                </div>
                <div className="p-3.5 flex justify-between gap-4">
                  <span className="text-[#475569]">Entry / Target</span>
                  <span className="font-bold text-[#0B1F4D] text-right">{suspect || 'Sample Demo Entry'}</span>
                </div>
                <div className="p-3.5 flex justify-between gap-4">
                  <span className="text-[#475569]">Notes</span>
                  <span className="text-[#0B1F4D] text-right">{details || 'Simulated citizen submission for Zenigma demo.'}</span>
                </div>
              </div>
              <div className="text-xs text-[#475569] flex items-center gap-2">
                <Info className="w-4 h-4 text-[#1457D9]" />
                No live government API is called in this competition prototype.
              </div>
            </div>
          )}

          {step === 'done' && (
            <div className="text-center space-y-4 py-4">
              <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#15803D] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B1F4D]">Request Submitted!</h3>
              <p className="text-sm text-[#475569] max-w-md mx-auto">
                Citizens immediately receive a clear confirmation ID, plain-language next steps, and SMS tracking status.
              </p>
              <div className="inline-block px-6 py-3 rounded-2xl bg-[#F7F9FC] border-2 border-[#15803D]/40 font-mono-tech text-xl font-bold text-[#15803D]">
                {requestId}
              </div>
              <div className="text-xs text-[#475569] flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#15803D]" />
                Next step: Keep this ID safe to check status or unblock later.
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        {step !== 'safety' && (
          <div className="px-6 py-4 bg-[#F7F9FC] border-t border-[#D8E0EE] flex items-center justify-between gap-3">
            {step === 'done' ? (
              <button
                type="button"
                onClick={onClose}
                className="w-full ss-touch-target rounded-xl bg-[#0B1F4D] text-white font-extrabold hover:bg-[#1457D9]"
              >
                Done & Back to Story
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (step === 'details') {
                      if (service.id === 'chakshu-fraud' || service.id === 'ricwin-intl') setStep('safety');
                      else onClose();
                    } else if (step === 'otp') setStep('details');
                    else if (step === 'review') setStep('otp');
                  }}
                  className="ss-touch-target px-4 rounded-xl border border-[#CBD5E1] bg-white text-[#0B1F4D] font-bold flex items-center gap-1.5 hover:bg-[#EDF2F8]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (step === 'details') setStep('otp');
                    else if (step === 'otp') setStep('review');
                    else if (step === 'review') generateId();
                  }}
                  className="ss-touch-target px-6 rounded-xl bg-[#1457D9] text-white font-extrabold flex items-center gap-2 hover:bg-[#0F46B3]"
                >
                  {step === 'review' ? 'Submit Request' : 'Continue'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
