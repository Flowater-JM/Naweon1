import React, { useState } from 'react';

// --- 아이콘 컴포넌트들 (설치 없이 사용하기 위해 직접 정의) ---
const AlertTriangle = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>
  </svg>
);
const GitMerge = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>
  </svg>
);
const Layers = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>
  </svg>
);
const Target = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
  </svg>
);
const ArrowRight = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
  </svg>
);
const Users = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);
const Sprout = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>
  </svg>
);
const Coins = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>
  </svg>
);
const Home = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
);
const Network = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>
  </svg>
);

// --- 메인 컴포넌트 ---
const SmartFarmDiagram = () => {
  const [activeTab, setActiveTab] = useState('problem');

  // 데이터 구조
  const content = {
    problem: {
      id: 'problem',
      title: '① 문제 진단',
      subtitle: '왜 청년은 떠나는가?',
      color: 'red',
      icon: <AlertTriangle className="w-6 h-6" />,
      summary: '진입 장벽과 정주 여건 부족으로 인한 이탈',
      details: [
        { label: '농지·부지', text: '감당 불가능한 초기 토지/시설 비용' },
        { label: '금융 위험', text: '5~10억 대출 구조 (성공 아니면 파산)' },
        { label: '정주 여건', text: '주거·교통·문화 인프라 부족' },
        { label: '관계망', text: '또래 커뮤니티 및 멘토 네트워크 부재' }
      ],
      insight: '임대 기간(5~10년) 종료 후 지역 내 기반이 없어 타지로 이탈하는 현상 반복'
    },
    strategy: {
      id: 'strategy',
      title: '② 전략 축',
      subtitle: 'Two-Track & 파이프라인',
      color: 'emerald',
      icon: <GitMerge className="w-6 h-6" />,
      summary: '대상별 맞춤형 진입 경로 설계 (안착 vs 성장)',
      tracks: [
        {
          name: 'Track A: 안전 안착 (Safe-Landing)',
          target: '기반 없는 비승계 청년',
          goal: '실패해도 인생이 망가지지 않는 진입·학습 기회 제공'
        },
        {
          name: 'Track B: 스케일업 (Scale-Up)',
          target: '역량 있는 청년·승계농',
          goal: '주변 토지·금융·기술 패키지로 규모화 및 법인화 지원'
        }
      ],
      steps: ['모집', '선발/진단', '교육/실습', '임대입주', '스케일업', '지역정착']
    },
    tools: {
      id: 'tools',
      title: '③ 정책 수단',
      subtitle: '4대 핵심 패키지',
      color: 'blue',
      icon: <Layers className="w-6 h-6" />,
      summary: '토지·금융·정주·관계망의 통합 지원',
      items: [
        { icon: <Sprout size={18}/>, title: '토지·공간', desc: '임대 종료 후 중장기 토지 확보 플랜(토지은행, REITs)' },
        { icon: <Coins size={18}/>, title: '금융·투자', desc: '매출 연계 상환, 정주 펀드, 보증 지원 (대출 리스크 완화)' },
        { icon: <Home size={18}/>, title: '정주·생활', desc: '직주근접 기숙형/공유주택, 육아·교육 패키지' },
        { icon: <Network size={18}/>, title: '관계망', desc: '또래 네트워킹, 전문가 멘토링, 협동조합' }
      ]
    },
    outcome: {
      id: 'outcome',
      title: '④ 거버넌스 & 성과',
      subtitle: '지속 가능한 생태계',
      color: 'amber',
      icon: <Target className="w-6 h-6" />,
      summary: '남원형 거버넌스와 최종 목표',
      governance: '남원시(정책) + 농식품부(재원) + 민간(운영/투자) 협력 모델',
      goals: [
        '청년농의 실질적 소득 및 자산 형성',
        '임대 종료 후 남원 정착 비율 증가',
        '스마트팜의 지역 장기 성장 동력화'
      ]
    }
  };

  const renderActiveContent = () => {
    const data = content[activeTab];
    
    // 문제 진단 뷰
    if (activeTab === 'problem') {
      return (
        <div className="animate-fade-in space-y-4">
          <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-lg">
            <h3 className="text-red-400 font-bold text-lg mb-2 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" /> 핵심 4대 제약
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.details.map((item, idx) => (
                <div key={idx} className="bg-gray-800 p-3 rounded border border-gray-700">
                  <span className="text-red-300 font-bold block mb-1">{item.label}</span>
                  <span className="text-gray-300 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-red-500/20 text-sm text-gray-300">
              <span className="font-bold text-red-400">Insight:</span> {data.insight}
            </div>
          </div>
        </div>
      );
    }

    // 전략 축 뷰
    if (activeTab === 'strategy') {
      return (
        <div className="animate-fade-in space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.tracks.map((track, idx) => (
              <div key={idx} className={`p-4 rounded-lg border ${idx === 0 ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-teal-900/20 border-teal-500/30'}`}>
                <h4 className={`font-bold text-lg mb-2 ${idx === 0 ? 'text-emerald-400' : 'text-teal-400'}`}>{track.name}</h4>
                <div className="text-sm text-gray-300 mb-2"><span className="font-semibold text-white">대상:</span> {track.target}</div>
                <div className="text-sm text-gray-400">{track.goal}</div>
              </div>
            ))}
          </div>
          
          <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
            <h4 className="text-emerald-400 font-bold text-sm mb-3">청년농 파이프라인 6단계</h4>
            <div className="flex flex-wrap items-center gap-2 justify-center">
              {data.steps.map((step, idx) => (
                <div key={idx} className="flex items-center">
                  <span className="px-3 py-1 bg-gray-900 border border-emerald-500/40 rounded-full text-xs text-emerald-100 whitespace-nowrap">
                    {step}
                  </span>
                  {idx < data.steps.length - 1 && <ArrowRight className="w-4 h-4 text-gray-600 mx-1" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // 정책 수단 뷰
    if (activeTab === 'tools') {
      return (
        <div className="animate-fade-in space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.items.map((item, idx) => (
              <div key={idx} className="flex gap-3 p-3 bg-blue-900/10 border border-blue-500/20 rounded-lg hover:bg-blue-900/20 transition-colors">
                <div className="mt-1 text-blue-400">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-blue-300 text-sm">{item.title}</h4>
                  <p className="text-xs text-gray-300 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 성과 뷰
    if (activeTab === 'outcome') {
      return (
        <div className="animate-fade-in space-y-4">
          <div className="bg-amber-900/20 border border-amber-500/30 p-4 rounded-lg mb-4">
            <h4 className="text-amber-400 font-bold mb-2 flex items-center gap-2">
              <Users size={18} /> 남원형 거버넌스
            </h4>
            <p className="text-sm text-gray-300">{data.governance}</p>
          </div>
          
          <div className="space-y-2">
            <h4 className="text-amber-200 font-bold text-sm">최종 기대 효과</h4>
            {data.goals.map((goal, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-gray-800 p-3 rounded border border-gray-700">
                <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                <span className="text-gray-200 text-sm">{goal}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans selection:bg-emerald-500/30">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 mb-2">
            남원 스마트팜 육성지구 고도화 모델
          </h1>
          <p className="text-slate-400 text-sm md:text-base">
            청년 유입에서 정착(정주)까지 이어지는 순환 구조 시각화
          </p>
        </header>

        {/* Main Flow Navigation (Desktop) */}
        <div className="hidden md:flex justify-between items-center mb-8 relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -z-10 transform -translate-y-1/2"></div>
          
          {Object.values(content).map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveTab(section.id)}
              className={`flex flex-col items-center gap-3 p-4 rounded-xl transition-all duration-300 w-48 group bg-slate-950 ${
                activeTab === section.id 
                  ? `scale-110 border-2 border-${section.color}-500 shadow-lg shadow-${section.color}-900/20` 
                  : 'border border-slate-700 hover:border-slate-500 opacity-70 hover:opacity-100'
              }`}
            >
              <div className={`
                p-3 rounded-full 
                ${activeTab === section.id ? `bg-${section.color}-500 text-white` : 'bg-slate-800 text-slate-400'}
              `}>
                {section.icon}
              </div>
              <div className="text-center">
                <div className={`font-bold text-sm ${activeTab === section.id ? `text-${section.color}-400` : 'text-slate-300'}`}>
                  {section.title}
                </div>
                <div className="text-xs text-slate-500 mt-1">{section.subtitle}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden overflow-x-auto gap-2 mb-6 pb-2 scrollbar-hide">
           {Object.values(content).map((section) => (
             <button
               key={section.id}
               onClick={() => setActiveTab(section.id)}
               className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold border transition-colors ${
                 activeTab === section.id
                   ? `bg-${section.color}-500/20 border-${section.color}-500 text-${section.color}-400`
                   : 'bg-slate-800 border-slate-700 text-slate-400'
               }`}
             >
               {section.title}
             </button>
           ))}
        </div>

        {/* Content Display Area */}
        <div className="grid md:grid-cols-12 gap-6">
          {/* Left Panel: Summary & Context */}
          <div className="md:col-span-4 space-y-4">
            <div className={`h-full p-6 rounded-2xl border bg-slate-900/50 backdrop-blur border-${content[activeTab].color}-500/20 flex flex-col justify-center`}>
              <div className={`inline-block p-3 rounded-lg bg-${content[activeTab].color}-500/10 mb-4 w-fit`}>
                <div className={`text-${content[activeTab].color}-400`}>
                  {content[activeTab].icon}
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2">{content[activeTab].title}</h2>
              <h3 className={`text-lg text-${content[activeTab].color}-400 font-medium mb-4`}>
                {content[activeTab].subtitle}
              </h3>
              <p className="text-slate-300 leading-relaxed">
                {content[activeTab].summary}
              </p>
            </div>
          </div>

          {/* Right Panel: Detailed View */}
          <div className="md:col-span-8">
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 min-h-[300px]">
              {renderActiveContent()}
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700 text-center text-sm text-slate-400">
          이 모델은 <strong>"단순 유입"</strong>을 넘어 <strong>"지역 내 완전한 정착"</strong>을 목표로 하는 순환형 생태계를 그립니다.
        </div>
      </div>
    </div>
  );
};

export default SmartFarmDiagram;