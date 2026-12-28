import React, { useState } from 'react';
import { BookOpen, Calculator, FlaskConical, Globe, Monitor, Scale, Shield, Wrench, Users, HeartHandshake, Moon, Briefcase, Sprout, Home, Activity, Palette, MessageCircle } from 'lucide-react';
import type { TopicDiagramType } from '../types';

export const APP_ICON_PATH = '/pwa-192x192.png';

export const IMAGE_PATHS = {
  hero: '/src/assets/images/hero_smartstudy_companion_1798237435205.jpg',
  maths: '/src/assets/images/subject_maths_hub_1798237435705.jpg',
  science: '/src/assets/images/subject_science_hub_1798237435172.jpg',
  english: '/src/assets/images/subject_english_hub_1798237436357.jpg',
};

export function AppIcon({
  size = 'md',
  className = '',
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}) {
  const dims =
    size === 'xs'
      ? 'w-5 h-5 rounded-md'
      : size === 'sm'
      ? 'w-7 h-7 rounded-lg'
      : size === 'md'
      ? 'w-9 h-9 rounded-xl'
      : size === 'lg'
      ? 'w-12 h-12 rounded-2xl'
      : 'w-16 h-16 rounded-2xl';

  return (
    <span className={`inline-flex items-center justify-center overflow-hidden bg-[#04276B] shrink-0 ${dims} ${className}`}>
      <img
        src={APP_ICON_PATH}
        alt="SMARTSTUDY app icon"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
    </span>
  );
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'SMARTSTUDY',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F3A73] via-[#0284C7] to-[#15803D] text-white p-6 ${className}`}
      >
        <BookOpen className="w-10 h-10 opacity-90 mb-2" />
        <span className="text-sm font-semibold text-center">{fallbackTitle}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function SubjectIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
  switch (name) {
    case 'Calculator': return <Calculator className={className} />;
    case 'BookOpen': return <BookOpen className={className} />;
    case 'FlaskConical': return <FlaskConical className={className} />;
    case 'Wrench': return <Wrench className={className} />;
    case 'Monitor': return <Monitor className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Scale': return <Scale className={className} />;
    case 'Shield': return <Shield className={className} />;
    case 'HeartHandshake': return <HeartHandshake className={className} />;
    case 'Moon': return <Moon className={className} />;
    case 'Briefcase': return <Briefcase className={className} />;
    case 'Sprout': return <Sprout className={className} />;
    case 'Home': return <Home className={className} />;
    case 'Activity': return <Activity className={className} />;
    case 'Palette': return <Palette className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'MessageCircle': return <MessageCircle className={className} />;
    default: return <BookOpen className={className} />;
  }
}

export function EducationalDiagram({ kind }: { kind: TopicDiagramType['kind'] }) {
  if (kind === 'plant-cell') {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-4">
        <p className="text-xs font-semibold text-[#0F3A73] mb-3">Interactive Diagram · Basic Plant Cell</p>
        <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto">
          <rect x="20" y="18" width="260" height="164" rx="22" fill="#DCFCE7" stroke="#15803D" strokeWidth="6" />
          <rect x="34" y="32" width="232" height="136" rx="16" fill="#F0FDF4" stroke="#22C55E" strokeWidth="2" strokeDasharray="5 3" />
          <rect x="65" y="55" width="110" height="75" rx="28" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <text x="120" y="96" textAnchor="middle" fontSize="11" fill="#0B2545" fontWeight="600">Vacuole</text>
          <circle cx="215" cy="86" r="24" fill="#FED7AA" stroke="#EA580C" strokeWidth="2.5" />
          <text x="215" y="90" textAnchor="middle" fontSize="10" fill="#0B2545" fontWeight="600">Nucleus</text>
          <ellipse cx="75" cy="146" rx="16" ry="9" fill="#16A34A" />
          <ellipse cx="145" cy="149" rx="16" ry="9" fill="#16A34A" />
          <ellipse cx="220" cy="142" rx="16" ry="9" fill="#16A34A" />
          <line x1="280" y1="45" x2="315" y2="45" stroke="#0B2545" strokeWidth="1.5" />
          <text x="320" y="49" fontSize="11" fill="#0B2545">Cell wall (support)</text>
          <line x1="239" y1="86" x2="315" y2="86" stroke="#0B2545" strokeWidth="1.5" />
          <text x="320" y="90" fontSize="11" fill="#0B2545">Nucleus (control)</text>
          <line x1="236" y1="142" x2="315" y2="142" stroke="#0B2545" strokeWidth="1.5" />
          <text x="320" y="146" fontSize="11" fill="#0B2545">Chloroplast (food)</text>
        </svg>
      </div>
    );
  }
  if (kind === 'photosynthesis') {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-4">
        <p className="text-xs font-semibold text-[#15803D] mb-3">Visual Flow · How Green Leaves Make Food</p>
        <svg viewBox="0 0 420 150" className="w-full max-w-md mx-auto">
          <circle cx="55" cy="35" r="22" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
          <text x="55" y="39" textAnchor="middle" fontSize="10" fill="#7C2D12" fontWeight="600">Sunlight</text>
          <line x1="78" y1="45" x2="150" y2="75" stroke="#EA580C" strokeWidth="2.5" markerEnd="url(#arrow)" />
          <ellipse cx="210" cy="80" rx="68" ry="36" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
          <text x="210" y="77" textAnchor="middle" fontSize="11" fill="#FFFFFF" fontWeight="700">Green Leaf</text>
          <text x="210" y="92" textAnchor="middle" fontSize="9.5" fill="#DCFCE7">(Chlorophyll)</text>
          <text x="35" y="112" fontSize="10" fill="#0369A1" fontWeight="600">Water + CO₂ →</text>
          <text x="290" y="68" fontSize="10" fill="#15803D" fontWeight="600">→ Glucose (Food)</text>
          <text x="290" y="96" fontSize="10" fill="#0284C7" fontWeight="600">→ Oxygen (Air)</text>
        </svg>
      </div>
    );
  }
  if (kind === 'pulley') {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-4">
        <p className="text-xs font-semibold text-[#C2410C] mb-3">Diagram · Fixed Single Pulley (MA = Load ÷ Effort)</p>
        <svg viewBox="0 0 340 170" className="w-full max-w-sm mx-auto">
          <rect x="80" y="12" width="180" height="8" rx="4" fill="#334155" />
          <line x1="170" y1="20" x2="170" y2="55" stroke="#334155" strokeWidth="3" />
          <circle cx="170" cy="55" r="24" fill="#E0F2FE" stroke="#0F3A73" strokeWidth="3" />
          <circle cx="170" cy="55" r="5" fill="#0F3A73" />
          <line x1="146" y1="55" x2="146" y2="118" stroke="#EA580C" strokeWidth="3" />
          <rect x="122" y="118" width="48" height="36" rx="4" fill="#0F3A73" />
          <text x="146" y="140" textAnchor="middle" fontSize="10" fill="#FFFFFF" fontWeight="600">Load</text>
          <line x1="194" y1="55" x2="194" y2="128" stroke="#EA580C" strokeWidth="3" />
          <polygon points="194,142 187,128 201,128" fill="#EA580C" />
          <text x="210" y="136" fontSize="10.5" fill="#C2410C" fontWeight="600">Effort (Pull)</text>
        </svg>
      </div>
    );
  }
  if (kind === 'circuit') {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-4">
        <p className="text-xs font-semibold text-[#0F3A73] mb-3">Diagram · Simple Closed Electric Circuit</p>
        <svg viewBox="0 0 380 150" className="w-full max-w-sm mx-auto">
          <rect x="65" y="25" width="250" height="100" rx="8" fill="none" stroke="#0F3A73" strokeWidth="3" />
          <rect x="160" y="11" width="60" height="28" fill="#F8FAFC" />
          <line x1="184" y1="15" x2="184" y2="35" stroke="#0284C7" strokeWidth="3" />
          <line x1="196" y1="20" x2="196" y2="30" stroke="#0F3A73" strokeWidth="5" />
          <text x="190" y="54" textAnchor="middle" fontSize="10" fill="#0B2545" fontWeight="600">Battery (+ / −)</text>
          <circle cx="190" cy="125" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text x="190" y="129" textAnchor="middle" fontSize="10" fill="#92400E" fontWeight="600">Bulb</text>
          <text x="325" y="79" fontSize="10" fill="#15803D" fontWeight="600">Current →</text>
        </svg>
      </div>
    );
  }
  if (kind === 'angles') {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-4">
        <p className="text-xs font-semibold text-[#0F3A73] mb-3">Diagram · Angles on a Straight Line = 180°</p>
        <svg viewBox="0 0 340 130" className="w-full max-w-sm mx-auto">
          <line x1="30" y1="100" x2="310" y2="100" stroke="#0B2545" strokeWidth="3" />
          <line x1="170" y1="100" x2="235" y2="30" stroke="#0284C7" strokeWidth="3" />
          <path d="M 195 100 A 25 25 0 0 0 187 82" fill="none" stroke="#EA580C" strokeWidth="2.5" />
          <path d="M 187 82 A 25 25 0 0 0 145 100" fill="none" stroke="#15803D" strokeWidth="2.5" />
          <text x="208" y="88" fontSize="11" fill="#EA580C" fontWeight="700">68°</text>
          <text x="122" y="82" fontSize="11" fill="#15803D" fontWeight="700">x = 112°</text>
        </svg>
      </div>
    );
  }
  // fractions visualizer
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-4">
      <p className="text-xs font-semibold text-[#0F3A73] mb-3">Visual Model · Comparing 3/4 and 1/2</p>
      <div className="space-y-3 max-w-sm mx-auto">
        <div>
          <p className="text-xs text-slate-600 mb-1">3/4 (3 out of 4 equal parts shaded)</p>
          <div className="grid grid-cols-4 gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`h-8 rounded-md border border-sky-700/20 ${i < 3 ? 'bg-[#0284C7]' : 'bg-white'}`} />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs text-slate-600 mb-1">1/2 = 2/4 (2 out of 4 equal parts shaded)</p>
          <div className="grid grid-cols-4 gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`h-8 rounded-md border border-emerald-700/20 ${i < 2 ? 'bg-[#15803D]' : 'bg-white'}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
