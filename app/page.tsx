"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Sparkles, Moon, Sun, ScrollText, Users, 
  MessageCircle, Instagram, Send, Star, Compass
} from 'lucide-react';

// SNS 및 외부 링크 데이터
const socialLinks = [
  { id: 'blog', name: 'Blog', icon: <ScrollText className="w-5 h-5" />, href: "https://blog.naver.com/miholang", color: "bg-[#03C75A]" },
  { id: 'insta', name: 'Instagram', icon: <Instagram className="w-5 h-5" />, href: "https://www.instagram.com/miholang", color: "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500" },
  { id: 'threads', name: 'Threads', icon: <Send className="w-5 h-5" />, href: "#", color: "bg-black" },
  { id: 'kakao', name: 'Kakao', icon: <MessageCircle className="w-5 h-5 fill-current" />, href: "https://open.kakao.com/me/miholang", color: "bg-[#FEE500] text-[#3C1E1E]" },
];

// 메인 서비스 카드 데이터
const services = [
  { title: "띠별 주간 운세", desc: "미호랑이 들려주는 한 주간의 띠별 흐름", href: "/zodiac/weekly", icon: <Sun className="text-orange-400" />, badge: "Weekly" },
  { title: "띠별 월간 운세", desc: "한 달의 큰 흐름을 짚어보는 명리 분석", href: "/zodiac/monthly", icon: <Sparkles className="text-yellow-400" />, badge: "Monthly" },
  { title: "별자리 주간 운세", desc: "우주의 기운으로 읽는 나의 이번 주", href: "/star/weekly", icon: <Moon className="text-indigo-400" />, badge: "Weekly" },
  { title: "별자리 월간 운세", desc: "별들의 움직임이 전하는 한 달의 메시지", href: "/star/monthly", icon: <Star className="text-purple-400" />, badge: "Monthly" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-orange-500/30">
      {/* 1. Header: SNS 퀵링크 */}
      <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center font-black text-xs">M</div>
            <span className="font-black tracking-tighter text-xl uppercase italic">Miholang</span>
          </div>
          <div className="flex gap-3">
            {socialLinks.map(link => (
              <a key={link.id} href={link.href} target="_blank" rel="noreferrer" 
                 className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform ${link.color}`}>
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto pt-32 pb-20 px-6">
        {/* 2. Intro Section: 미호랑 소개 */}
        <section className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-indigo-900 via-slate-800 to-slate-900 p-10 md:p-16 mb-12 border border-white/10 shadow-2xl text-center md:text-left">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full flex items-center justify-center text-[100px] shadow-inner border border-white/20">
              🦊 {/* 여기에 미호랑 캐릭터 이미지 배치를 추천합니다! */}
            </div>
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-orange-500/20 text-orange-400 font-black text-xs tracking-widest uppercase mb-4">Miholang Story</span>
              <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
                호랑이가 되고 싶은 <br />
                <span className="text-orange-400">꼬리 4개 아기 여우</span> 미호랑
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed max-w-xl font-medium mb-8">
                구미호가 될 운명이지만 호랑이를 동경하는 아기 여우 미호랑의 세계에 오신 것을 환영합니다. 
                미호랑이 제안하는 영리하고 용감한 삶의 지혜를 만나보세요.
              </p>
              <Link href="/intro" className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black hover:bg-orange-400 hover:text-white transition-all shadow-xl">
                미호랑 이야기 더보기
              </Link>
            </div>
          </div>
        </section>

        {/* 3. Main Services: 운세 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <Link href={service.href} key={index} className="group bg-slate-800/50 p-8 rounded-[2.5rem] border border-white/5 hover:border-orange-500/50 hover:bg-slate-800 transition-all shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                {service.icon}
              </div>
              <span className="text-[10px] font-black tracking-widest uppercase text-slate-500 mb-2 block">{service.badge}</span>
              <h3 className="text-xl font-black mb-3">{service.title}</h3>
              <p className="text-sm text-slate-400 font-medium leading-relaxed">{service.desc}</p>
            </Link>
          ))}
        </div>

        {/* 4. 심층 분석 및 자미두수 섹션 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/analysis/saju" className="md:col-span-1 bg-gradient-to-br from-orange-600 to-orange-800 p-8 rounded-[2.5rem] flex flex-col justify-between group shadow-xl border border-white/10">
            <Users className="w-10 h-10 mb-8 opacity-50 group-hover:rotate-12 transition-transform" />
            <div>
              <h3 className="text-2xl font-black mb-2">캐릭터 사주 분석</h3>
              <p className="text-orange-100/70 text-sm font-medium">명리학으로 풀어보는 <br />미호랑과 친구들의 운명</p>
            </div>
          </Link>
          
          <Link href="/analysis/jami" className="md:col-span-1 bg-slate-800 p-8 rounded-[2.5rem] flex flex-col justify-between group border border-white/5 hover:border-indigo-500/50 shadow-xl">
            <Compass className="w-10 h-10 mb-8 text-indigo-400 opacity-50 group-hover:spin-slow transition-transform" />
            <div>
              <h3 className="text-2xl font-black mb-2 text-indigo-100">자미두수 캐릭터 분석</h3>
              <p className="text-slate-400 text-sm font-medium">하늘의 별자리 배치로 보는 <br />미호랑의 본질적 성향</p>
            </div>
          </Link>

          <Link href="/info/jami" className="md:col-span-1 bg-indigo-900/40 p-8 rounded-[2.5rem] flex flex-col justify-between group border border-indigo-500/20 hover:bg-indigo-900/60 shadow-xl">
            <Moon className="w-10 h-10 mb-8 text-indigo-300 opacity-50 group-hover:animate-pulse" />
            <div>
              <h3 className="text-2xl font-black mb-2 text-indigo-50">자미두수 소개</h3>
              <p className="text-indigo-200/60 text-sm font-medium">신비로운 별들의 학문, <br />자미두수란 무엇인가요?</p>
            </div>
          </Link>
        </div>

        {/* 5. Footer 및 상담 문의 */}
        <footer className="mt-20 pt-10 border-t border-white/5 text-center">
          <div className="mb-8">
             <Link href="https://open.kakao.com/me/miholang" className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-400 text-slate-900 rounded-xl font-black shadow-lg hover:scale-105 transition-transform">
               <MessageCircle className="w-5 h-5 fill-current" />
               실시간 상담 문의하기
             </Link>
          </div>
          <p className="text-slate-500 text-xs font-black tracking-widest uppercase">
            © 2026 MIHOLANG BRAND | ALL RIGHTS RESERVED 🦊
          </p>
        </footer>
      </main>
    </div>
  );
}