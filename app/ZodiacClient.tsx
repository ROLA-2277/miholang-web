"use client";

import React, { useState, useRef } from 'react';
import { Calendar, MessageCircle, Instagram, ChevronLeft, ChevronRight, Palette, Hash, Gem, Moon, Leaf, Heart, Coins, Briefcase, Users } from 'lucide-react';

// 1. 변하지 않는 고정 디자인 (배경색, 이모지 등은 코드가 알아서 예쁘게 잡아줍니다!)
const defaultAnimals = [
  { id: 'rat', name: '쥐띠', emoji: '🐭', years: '96, 84, 72년생', gradient: 'from-gray-500 to-slate-600', text: 'text-white' },
  { id: 'ox', name: '소띠', emoji: '🐮', years: '97, 85, 73년생', gradient: 'from-yellow-400 to-amber-600', text: 'text-black' },
  { id: 'tiger', name: '호랑이띠', emoji: '🐯', years: '98, 86, 74년생', gradient: 'from-green-500 to-emerald-700', text: 'text-white' },
  { id: 'rabbit', name: '토끼띠', emoji: '🐰', years: '99, 87, 75년생', gradient: 'from-blue-400 to-cyan-600', text: 'text-white' },
  { id: 'dragon', name: '용띠', emoji: '🐲', years: '00, 88, 76년생', gradient: 'from-yellow-500 to-amber-700', text: 'text-white' },
  { id: 'snake', name: '뱀띠', emoji: '🐍', years: '01, 89, 77년생', gradient: 'from-red-500 to-rose-700', text: 'text-white' },
  { id: 'horse', name: '말띠', emoji: '🐴', years: '02, 90, 78년생', gradient: 'from-pink-400 to-rose-500', text: 'text-white' },
  { id: 'sheep', name: '양띠', emoji: '🐑', years: '03, 91, 79년생', gradient: 'from-orange-100 to-amber-200', text: 'text-slate-900' },
  { id: 'monkey', name: '원숭이띠', emoji: '🐒', years: '04, 92, 80년생', gradient: 'from-slate-100 to-gray-300', text: 'text-slate-900' },
  { id: 'rooster', name: '닭띠', emoji: '🐔', years: '05, 93, 81년생', gradient: 'from-slate-300 to-gray-500', text: 'text-slate-900' },
  { id: 'dog', name: '개띠', emoji: '🐶', years: '06, 94, 82년생', gradient: 'from-yellow-800 to-orange-900', text: 'text-white' },
  { id: 'pig', name: '돼지띠', emoji: '🐷', years: '07, 95, 83년생', gradient: 'from-gray-400 to-slate-600', text: 'text-white' }
];

const DetailIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'Love': return <Heart className="w-5 h-5" />;
    case 'Wealth': return <Coins className="w-5 h-5" />;
    case 'Work': return <Briefcase className="w-5 h-5" />;
    case 'Social': return <Users className="w-5 h-5" />;
    default: return <Heart className="w-5 h-5" />;
  }
};

export default function ZodiacClient({ notionData }: { notionData: any[] }) {
  const [activeId, setActiveId] = useState('tiger');
  const animalListRef = useRef<HTMLDivElement>(null);
  // 노션 데이터 중 첫 번째 줄(index 0)에서 공통 날짜와 이슈를 뽑아옵니다.
  const globalDate = notionData[0]?.weeklyDate || '날짜 정보 없음';
  const globalIssue = notionData[0]?.weeklyIssue || '주간 이슈 정보 없음';

  // 2. 고정 디자인에 대표님이 노션에 쓴 '글씨'를 찰떡같이 합칩니다!
  const animals = defaultAnimals.map(baseAnimal => {
    const foundData = notionData.find(n => n.name === baseAnimal.name);
    
    // 노션에 아직 데이터를 안 썼다면 에러나지 않게 임시 텍스트를 보여줍니다.
    const safeData = foundData || {
      theme: '운세 업데이트 준비중입니다 ✨',
      message: '조금만 기다려주세요!',
      color: '-', colorHex: '#000000', luckyNumber: '-', item: '-', itemEmoji: '📦',
      love: { title: '-', body: '-', key: '-' },
      wealth: { title: '-', body: '-', key: '-' },
      work: { title: '-', body: '-', key: '-' },
      social: { title: '-', body: '-', key: '-' },
      caution: { title: '-', body: '-', key: '-' },
      direction: { title: '-', body: '-', key: '-' }
    };

    return { ...baseAnimal, ...safeData };
  });

  const activeData = animals.find(a => a.id === activeId) || animals[0];

  const scrollAnimals = (direction: 'left' | 'right') => {
    if (animalListRef.current) {
      const amount = 300;
      animalListRef.current.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
    }
  };

  const renderDetailCard = (type: string, content: any, colorBase: string) => {
    const colors: Record<string, string> = {
      pink: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
      orange: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
      indigo: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20',
      emerald: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
    };

    return (
      <div className="glass-card p-6 md:p-7 rounded-[2rem] border-white/5 transition-all group">
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-11 h-11 rounded-xl ${colors[colorBase]} flex items-center justify-center shadow-md`}>
            <DetailIcon type={type} />
          </div>
          <h4 className="font-black text-lg md:text-xl text-slate-100 uppercase tracking-tighter">{type}</h4>
        </div>
        <div className="space-y-4">
          <p className="font-black text-orange-400 text-lg md:text-xl leading-tight">{content.title}</p>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed font-medium whitespace-pre-wrap">{content.body}</p>
          <div className="pt-4 border-t border-white/10 flex items-baseline gap-2">
            <span className="text-[12px] text-slate-500 font-black uppercase tracking-widest">🔑 Key:</span>
            <span className="text-base md:text-lg font-black text-yellow-400 drop-shadow-sm">{content.key}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen text-slate-100 selection:bg-orange-500/30 overflow-x-hidden bg-slate-900 text-left" style={{ fontFamily: "'Pretendard', sans-serif" }}>
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .animal-btn-width { min-width: 5.2rem; width: 5.2rem; }
        .animal-btn-height { height: 6.5rem; } 
        .glass-card { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.1); }
        .bg-pattern { background-image: radial-gradient(rgba(249, 115, 22, 0.05) 1px, transparent 1px); background-size: 30px 30px; }
        .speech-bubble::after { content: ''; position: absolute; bottom: -6px; left: 18px; border-width: 6px 6px 0; border-style: solid; border-color: #fbbf24 transparent transparent; }
      `}} />

      <div className="bg-pattern min-h-screen">
        <header className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-slate-900 pt-8 pb-14 md:pt-10 md:pb-16 px-4 md:px-6 border-white/5">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none"></div>
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="flex items-center justify-between pl-2 md:pl-4 pr-2">
              <div className="flex items-center justify-start gap-3 md:gap-6">
                <div className="relative flex items-center justify-center flex-shrink-0">
                  <div className="relative w-14 h-14 md:w-20 md:h-20 flex-shrink-0">
                    <div className="w-full h-full rounded-full flex items-center justify-center shadow-lg shadow-orange-500/20 bg-orange-50 p-2 overflow-hidden border-2 border-orange-400/30">
                      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 75.87 85.04">
                        <path fill="#a61f24" d="M73.8,36.26C73.42,16.62,57.38.82,37.65.82S1.49,17.01,1.49,36.98c0,14.35,8.36,26.76,20.48,32.6-.16.2-.24.31-.24.31-8.66,8.38-14.94,2.67-14.94,2.67-1.1,4.71,16.24,10,16.24,10,20.84,5.04,36.13-9.87,36.13-9.87,14.72-13.32,14.65-32.25,14.65-32.25.09-1.5.08-2.89,0-4.18ZM37.73,4.58c.12,0,.24,0,.35,0,.1,0,.19,0,.29,0,.03,0,.06,0,.09,0,10.19.28,19.15,5.48,24.59,13.3.02.03.04.06.06.09.05.08.11.16.16.24.08.12.16.24.24.36.01.02.03.04.04.06.09.13.17.26.25.39.08.12.15.24.22.36,0,0,.01.02.02.02.48.78.92,1.59,1.33,2.41,3.65,10.43,1.02,17.56,1.02,17.56-4.71,17.32-20.81,17-20.81,17-8.16.63-14.55,4.63-18.65,8.11-11.8-4.35-20.21-15.7-20.21-29.01,0-17.07,13.83-30.9,30.89-30.91.03,0,.07,0,.1,0ZM45.58,72.27c-1.06,2.03-4.32,6.32-13.32,7.72,0,0-7.73,2.16-17.39-3.42,0,0,4.9.05,9.5-4.79,0,0,.29-.32.81-.84,1.14-1.12,3.4-3.19,6.29-5.02.05-.03.11-.07.16-.1,3.38-2.11,7.58-3.86,11.85-3.4,0,0-2.64,1.4-5.17,3.98-.04.04-.08.08-.12.13-1.44,1.49-2.83,3.36-3.67,5.56,0,0,7.31,2.17,11.51-.9,0,0-.11.42-.46,1.09Z"/>
                        <path fill="#a61f24" d="M19.58,33.86c2.65,1.72,4.42,1.67,5.21,1.51.15.92.39,1.82.72,2.67-.64,1.41-3.1,2.06-3.1,2.06-4.34.74-3.83,3.97-3.83,3.97.52-1.54,3.45-1.46,3.45-1.46,3.29.24,4.82-.74,5.38-1.25.6.76,1.28,1.45,2.03,2.05.34,1.56-1.52,3.53-1.52,3.53-3.3,2.91-1.17,5.39-1.17,5.39-.37-1.58,2.16-3.06,2.16-3.06,2.9-1.52,3.69-3.15,3.91-3.88,1.02.4,2.1.68,3.23.82.93,1.23.34,3.7.34,3.7-1.4,4.17,1.68,5.25,1.68,5.25-1.11-1.19.34-3.73.34-3.73,1.76-2.77,1.62-4.58,1.44-5.32,1.24-.22,2.41-.61,3.5-1.15,1.36.67,2.04,3,2.04,3,.85,4.32,4.07,3.72,4.07,3.72-1.55-.48-1.56-3.41-1.56-3.41.16-3.5-1.01-4.98-1.48-5.43.67-.62,1.27-1.31,1.8-2.06,1.52-.14,3.32,1.57,3.32,1.57,2.9,3.31,5.38,1.19,5.38,1.19-1.58.36-3.05-2.18-3.05-2.18-1.57-3.04-3.27-3.77-3.95-3.95.29-.88.49-1.8.59-2.75,1.21-1,3.76-.38,3.76-.38,4.17,1.42,5.26-1.66,5.26-1.66-1.19,1.1-3.73-.36-3.73-.36-2.98-1.9-4.84-1.61-5.46-1.42-.21-1.1-.57-2.15-1.04-3.14.61-1.41,3.02-2.13,3.02-2.13,4.31-.88,3.7-4.09,3.7-4.09-.47,1.55-3.4,1.57-3.4,1.57-3.52-.14-4.98,1.04-5.43,1.52-.62-.68-1.31-1.29-2.05-1.82-.25-1.54,1.54-3.44,1.54-3.44,3.3-2.91,1.16-5.39,1.16-5.39.37,1.58-2.16,3.06-2.16,3.06-3.11,1.63-3.79,3.38-3.94,4.02-1-.34-2.06-.55-3.15-.64-1-1.21-.39-3.75-.39-3.75,1.4-4.17-1.69-5.25-1.69-5.25,1.11,1.19-.34,3.73-.34,3.73-1.97,3.11-1.56,5-1.37,5.54-.95.21-1.87.53-2.73.93-1.42-.6-2.16-3-2.16-3-.92-4.3-4.12-3.66-4.12-3.66,1.56.46,1.6,3.39,1.6,3.39-.1,3.42,1.02,4.89,1.53,5.37-.61.55-1.17,1.16-1.67,1.82-1.56.35-3.54-1.49-3.54-1.49-2.95-3.27-5.4-1.11-5.4-1.11,1.58-.38,3.08,2.13,3.08,2.13,1.61,3,3.31,3.72,4,3.89-.31.85-.53,1.74-.65,2.67-1.26.85-3.63.26-3.63.26-4.16-1.44-5.27,1.63-5.27,1.63,1.2-1.1,3.73.38,3.73.38ZM37.61,23.68c5.33,0,9.64,4.32,9.64,9.64s-4.32,9.64-9.64,9.64-9.64-4.32-9.64-9.64,4.32-9.64,9.64-9.64Z"/>
                      </svg>
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-black text-[8px] md:text-[9px] font-black px-2 py-0.5 rounded-full border border-orange-600 shadow-md whitespace-nowrap z-20">
                      MIHOLANG
                    </div>
                  </div>
                </div>
                
                <div className="text-left">
                  <h1 className="text-xl md:text-3xl font-extrabold tracking-tight leading-tight mb-3">
                    미호랑의 <span className="text-orange-400">주간 띠별 운세</span>
                  </h1>
                  <p className="text-sm md:text-base font-medium flex items-center gap-2 mt-1">
                    <Calendar className="w-4 h-4 md:w-5 md:h-5 text-orange-400" />
                    <span className="text-white font-bold">
                   {globalDate}  {/* 👈 기존 텍스트 지우고 이렇게 쓰세요 */}
                   </span>
                  </p>
                </div>
              </div>
              <div className="flex flex-row gap-2 md:gap-3 flex-shrink-0 ml-2">
                <a href="https://open.kakao.com/me/miholang" target="_blank" rel="noreferrer" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#FEE500] text-[#3C1E1E] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 border border-yellow-300">
                  <MessageCircle className="w-5 h-5 md:w-6 md:h-6 fill-current" />
                </a>
                <a href="https://www.instagram.com/miholang" target="_blank" rel="noreferrer" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 border border-pink-400">
                  <Instagram className="w-5 h-5 md:w-6 md:h-6" />
                </a>
                {/* 👇 여기 네이버 블로그 버튼 추가 */}
  <a href="https://blog.naver.com/miholang" target="_blank" rel="noreferrer" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#03C75A] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-200 border border-green-400">
    <span className="font-black text-lg md:text-xl italic font-serif">N</span>
  </a>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 -mt-8 pb-20 space-y-6 relative z-10">
          
          <div className="flex justify-start">
            <div className="w-full bg-black/60 backdrop-blur-md px-4 py-3 md:px-6 md:py-4 rounded-2xl border-2 border-orange-500 shadow-xl text-left">
              <span className="text-orange-400 font-black mr-2 tracking-widest uppercase text-xs md:text-sm">Weekly ISSUE :</span>
              <span className="text-white font-bold text-lg md:text-xl leading-relaxed">
               {globalIssue} {/* 👈 기존 텍스트 지우고 이렇게 쓰세요 */} 
              </span>
            </div>
          </div>

          <section className="bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-2xl p-4 shadow-xl overflow-hidden relative">
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <span className="text-xl">🌟</span>
                <span className="text-sm md:text-base font-black text-slate-100 uppercase tracking-wider">나의 띠 선택하기</span>
              </div>
              <div className="flex gap-1.5">
                <button onClick={() => scrollAnimals('left')} className="p-1.5 rounded-full bg-slate-700/50 hover:bg-slate-600 transition-colors text-slate-300 border border-slate-600">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={() => scrollAnimals('right')} className="p-1.5 rounded-full bg-slate-700/50 hover:bg-slate-600 transition-colors text-slate-300 border border-slate-600">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div ref={animalListRef} className="flex overflow-x-auto gap-3 py-1 px-4 no-scrollbar scroll-smooth">
              {animals.map(a => (
                <button 
                  key={a.id}
                  onClick={() => setActiveId(a.id)}
                  className={`animal-btn-width animal-btn-height flex-shrink-0 flex flex-col items-center justify-center p-2 rounded-[1.5rem] transition-all duration-300 ${
                    activeId === a.id 
                    ? `shadow-2xl bg-gradient-to-br ${a.gradient} ring-4 ring-white/10 ${a.text}` 
                    : 'glass-card border-white/5 text-slate-400 hover:bg-white/5'
                  }`}
                >
                  <span className={`text-3xl mb-2 transition-transform duration-300 ${activeId === a.id ? 'rotate-6 scale-110' : 'grayscale opacity-60'}`}>
                    {a.emoji}
                  </span>
                  <span className="text-[11px] font-bold tracking-tight">{a.name}</span>
                  <span className="text-[9px] opacity-60 mt-0.5 whitespace-nowrap">{a.years.split(',')[0]}~</span>
                </button>
              ))}
            </div>
          </section>

         {/* ZodiacClient.tsx 파일 내 240번째 줄 근처 */}
      <section className="space-y-6 text-left">
        <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative">
          {/* 👇 기존 activeData.gradient 대신 노션에서 가져온 colorHex를 배경색으로 적용합니다 */}
          <div 
            className="absolute inset-0 opacity-90 transition-colors duration-500" 
            style={{ backgroundColor: activeData.colorHex || '#475569' }} 
          ></div>
          
              <div className="relative p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
                
                <div className="relative flex-shrink-0 w-16 md:w-24 flex justify-center">
                  <div className="absolute top-[20px] -left-[120px] md:-top-10 md:-left-6 z-[33] bg-yellow-400 text-black px-3 py-1.5 rounded-xl font-black text-[11px] shadow-xl speech-bubble animate-bounce whitespace-nowrap border-2 border-orange-600">
                    🐯 미호랑의 조언
                  </div>
                  <div className="text-[75px] md:text-[90px] leading-none drop-shadow-2xl">
                    {activeData.emoji}
                  </div>
                </div>

                <div className={`flex-grow text-center md:text-left ${activeData.text}`}>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                    <span className="px-4 py-1 rounded-full bg-black/40 text-xs md:text-sm font-medium uppercase tracking-widest border border-white/10 shadow-sm text-white">{activeData.years}</span>
                    <div className="flex items-baseline gap-[15px]">
                      <span className="text-3xl md:text-4xl italic font-black">{activeData.name}</span>
                      <span className="text-lg md:text-xl font-normal opacity-90">주간 운세</span>
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black mb-4 tracking-tighter leading-tight drop-shadow-sm">
                    {activeData.theme}
                  </h3>
                  <div className="p-4 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 inline-block shadow-lg">
                    <p className="text-base md:text-lg leading-relaxed whitespace-pre-wrap">{activeData.message}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {renderDetailCard('Love', activeData.love, 'pink')}
              {renderDetailCard('Wealth', activeData.wealth, 'orange')}
              {renderDetailCard('Work', activeData.work, 'indigo')}
              {renderDetailCard('Social', activeData.social, 'emerald')}
            </div>

            <div className="bg-black/95 p-6 rounded-[2rem] flex flex-wrap items-center justify-around gap-6 border-2 border-orange-500 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 blur-3xl pointer-events-none"></div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center text-orange-400 border border-orange-500/40">
                  <Palette className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 font-black uppercase tracking-widest mb-1">Lucky Color</p>
                  <div className="flex items-center gap-2">
                    <span className="text-base md:text-lg font-black text-white tracking-tighter">{activeData.color}</span>
                    <div className="w-4 h-4 rounded-full border border-white/20 shadow-lg" style={{ backgroundColor: activeData.colorHex }}></div>
                  </div>
                </div>
              </div>

              <div className="w-px h-10 bg-white/10 hidden md:block"></div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center text-orange-400 border border-orange-500/40">
                  <Hash className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 font-black uppercase tracking-widest mb-1">Lucky Number</p>
                  <span className="text-base md:text-lg font-black text-white tracking-tighter">{activeData.luckyNumber}</span>
                </div>
              </div>

              <div className="w-px h-10 bg-white/10 hidden md:block"></div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/15 flex items-center justify-center text-orange-400 border border-orange-500/40">
                  <Gem className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[11px] text-slate-500 font-black uppercase tracking-widest mb-1">Lucky Item</p>
                  <span className="text-base md:text-lg font-black text-white tracking-tighter">
                    {activeData.item} <span className="text-xl ml-1 inline-block">{activeData.itemEmoji}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 p-5 md:p-6 rounded-3xl shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Moon className="w-6 h-6" />
                  </div>
                  <h4 className="font-black text-blue-100 text-lg md:text-xl">{activeData.caution.title}</h4>
                </div>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed font-medium mb-2 whitespace-pre-wrap">{activeData.caution.body}</p>
                <div className="pt-2 border-t border-blue-500/20 flex items-baseline gap-2">
                  <span className="text-[11px] text-blue-400 font-black uppercase tracking-widest">Key:</span>
                  <span className="text-base md:text-lg font-bold text-blue-200">{activeData.caution.key}</span>
                </div>
              </div>
              <div className="bg-emerald-500/10 backdrop-blur-xl border border-emerald-500/20 p-5 md:p-6 rounded-3xl shadow-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Leaf className="w-6 h-6" />
                  </div>
                  <h4 className="font-black text-emerald-100 text-lg md:text-xl">행운의 방향: {activeData.direction.title}</h4>
                </div>
                <p className="text-sm md:text-base text-slate-300 leading-relaxed font-medium mb-2 whitespace-pre-wrap">{activeData.direction.body}</p>
                <div className="pt-2 border-t border-emerald-500/20 flex items-baseline gap-2">
                  <span className="text-[11px] text-emerald-400 font-black uppercase tracking-widest">Key:</span>
                  <span className="text-base md:text-lg font-bold text-emerald-200">{activeData.direction.key}</span>
                </div>
              </div>
            </div>
          </section>

          <footer className="text-center space-y-3 pt-4">
            <div className="bg-orange-500/5 border border-orange-500/10 p-4 rounded-2xl">
              <p className="text-orange-200 text-lg md:text-xl font-medium italic">
                🐯 "호랑이처럼 용감하고 여우처럼 영리한 한 주 되세요!" ✨
              </p>
            </div>
            <p className="text-slate-400 text-xs opacity-90 uppercase tracking-widest">
              © 2026 Miholang Zodiac | Tiger Fox <span className="text-base md:text-lg">🦊</span>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}