import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Cpu, 
  Users, 
  Target, 
  Award, 
  Wine, 
  Trees, 
  Plane, 
  CheckCircle2,
  BrainCircuit,
  Lightbulb,
  Globe,
  ArrowRight,
  X,
  Mail
} from 'lucide-react';

// --- Components ---

interface FadeInSectionProps {
  children?: React.ReactNode;
  delay?: number;
}

const FadeInSection: React.FC<FadeInSectionProps> = ({ children, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outline';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyle = "px-8 py-3 uppercase tracking-widest text-sm font-semibold transition-all duration-300 transform hover:-translate-y-1";
  const variants = {
    primary: "bg-[#D4AF37] text-[#0A0A0A] hover:bg-white hover:text-black",
    outline: "border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A]"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const SectionHeading = ({ sub, title }: { sub: string, title: React.ReactNode }) => (
  <div className="mb-16 text-center">
    <span className="block text-[#D4AF37] text-sm tracking-[0.3em] uppercase mb-4 font-display">{sub}</span>
    <h2 className="text-3xl md:text-5xl leading-tight font-light text-white">{title}</h2>
    <div className="w-24 h-[1px] bg-[#D4AF37] mx-auto mt-8 opacity-50"></div>
  </div>
);

// --- Main App ---

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToApply = () => {
    const section = document.getElementById('apply');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-300 overflow-x-hidden selection:bg-[#D4AF37] selection:text-black">
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A]"></div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
          >
            <p className="text-[#D4AF37] tracking-[0.4em] text-xs md:text-sm uppercase mb-6 font-display">
              For C-Level Executives & Visionaries
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-white mb-6 leading-none">
              AI Leaders<br />Forum
            </h1>
            <p className="text-lg md:text-2xl font-light text-gray-300 mb-12 max-w-3xl mx-auto">
              의사결정의 새로운 기준, AI와 리더십의 결합
            </p>
            
            <Button onClick={scrollToApply}>
              Membership Inquiry
            </Button>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#D4AF37] opacity-60"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Intro: The Philosophy */}
      <section className="py-32 bg-[#0A0A0A] relative">
        <div className="container mx-auto px-6">
          <FadeInSection>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="order-2 md:order-1 relative group">
                 <div className="absolute -inset-4 border border-[#D4AF37]/20 z-0 translate-x-4 translate-y-4 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                 <img 
                  src="./neobespoke.png"
                  alt="Neo-Bespoke Systems: Hyper-tailored future suit with robotic measurement" 
                  className="relative z-10 w-full shadow-2xl border border-white/5 rounded-sm"
                 />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl md:text-5xl font-display text-white mb-8 leading-tight">
                  AI 시대,<br /> 
                  리더의 역할은 &mdash;<br />
                  <span className="text-[#D4AF37] italic">'기술'</span>이 아니라<br />
                  <span className="text-[#D4AF37] italic">'결정'</span>입니다.
                </h2>
                <div className="space-y-6 text-lg font-light leading-relaxed">
                  <p>
                    CEO가 모든 코딩과 알고리즘을 배울 수는 없습니다.<br/>
                    지금 리더에게 필요한 것은 AI 개발 능력이 아닌,<br/>
                    <strong className="text-white font-normal">AI를 활용한 '문제 정의'와 '의사 결정' 능력입니다.</strong>
                  </p>
                  <div className="pl-6 border-l border-[#D4AF37]">
                    <h4 className="text-[#D4AF37] text-xl font-display mb-2">The Bespoke Strategy</h4>
                    <p className="text-sm text-gray-400">
                      AI 리더스 포럼은 '최고급 맞춤 정장'과 같습니다.
                      참여하는 CEO의 비즈니스 상황(체형)에 맞춰, 
                      가장 트렌디한 AI 기술(원단)로 즉석에서 솔루션을 재단합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Curriculum: Tools for Leaders */}
      <section className="py-32 bg-[#0F0F0F]">
        <div className="container mx-auto px-6">
          <FadeInSection>
            <SectionHeading 
              sub="Curriculum" 
              title={<>리더의 책상 위,<br />가장 강력한 무기들</>} 
            />
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BrainCircuit size={48} />,
                title: "NotebookLM",
                desc: "방대한 자료 분석을 통한 아이디에이션 및 신규 비즈니스 모델 개발. 내 비즈니스 데이터를 학습시켜 나만의 AI 참모를 구축합니다."
              },
              {
                icon: <Cpu size={48} />,
                title: "Gemini Advanced",
                desc: "창의적 아이디어 구체화 및 즉각적인 슬라이드/문서 제작 자동화. 단순 업무 지시를 넘어선 전략적 파트너로서의 AI 활용법."
              },
              {
                icon: <Target size={48} />,
                title: "Scenario Planning",
                desc: "미래 불확실성에 대비한 시나리오 경영 기법과 AI 예측 모델 활용. 리스크를 최소화하고 최적의 경로를 탐색하는 의사결정 훈련."
              }
            ].map((item, idx) => (
              <FadeInSection key={idx} delay={idx * 0.2}>
                <div className="bg-[#0A0A0A] p-10 border border-[#222] hover:border-[#D4AF37] transition-colors duration-500 h-full group">
                  <div className="text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform duration-500">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl text-white font-display mb-4">{item.title}</h3>
                  <p className="text-gray-400 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Networking: Quarterly Plan */}
      <section className="py-32 bg-[#0A0A0A] relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#D4AF37]/5 to-transparent pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <FadeInSection>
            <SectionHeading 
              sub="Exclusive Networking" 
              title="비즈니스 그 이상의 가치" 
            />
          </FadeInSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                quarter: "1분기 [Culture]",
                title: "인문학 & 미식",
                desc: "주류 역사 인문학 및 막걸리 빚기 체험. (원주 인터불고 호텔)",
                icon: <Wine className="text-[#D4AF37]" />,
                img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop"
              },
              {
                quarter: "2분기 [Healing]",
                title: "숲 체험 & 숙박",
                desc: "천리포 수목원 프라이빗 숲 체험. 자연 속에서의 경영 구상.",
                icon: <Trees className="text-[#D4AF37]" />,
                img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop"
              },
              {
                quarter: "3분기 [Sports]",
                title: "리더스 골프 대회",
                desc: "AI 리더스 포럼 배 골프 대회. 프로 선수 동반 라운딩.",
                icon: <Award className="text-[#D4AF37]" />,
                img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?q=80&w=2070&auto=format&fit=crop"
              },
              {
                quarter: "4분기 [Global]",
                title: "해외 연수 & 포럼",
                desc: "CES, 중국 AI 포럼 등 글로벌 인사이트 탐방.",
                icon: <Plane className="text-[#D4AF37]" />,
                img: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2144&auto=format&fit=crop"
              }
            ].map((item, idx) => (
              <FadeInSection key={idx} delay={idx * 0.1}>
                <div className="group relative h-[400px] overflow-hidden border border-[#333] cursor-pointer">
                  <div className="absolute inset-0">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                    <div className="absolute inset-0 bg-[#0A0A0A]/70 group-hover:bg-[#0A0A0A]/40 transition-colors duration-500"></div>
                  </div>
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="flex items-center gap-3 mb-3">
                        {item.icon}
                        <span className="text-[#D4AF37] text-xs tracking-widest uppercase font-bold">{item.quarter}</span>
                      </div>
                      <h3 className="text-2xl text-white font-display mb-2">{item.title}</h3>
                      <p className="text-gray-300 text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Criteria */}
      <section className="py-32 bg-[#0F0F0F]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-[#0A0A0A] border border-[#D4AF37] p-12 md:p-20 text-center relative shadow-[0_0_50px_rgba(212,175,55,0.05)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0F0F0F] px-6 py-2">
              <Users size={32} className="text-[#D4AF37]" />
            </div>
            
            <FadeInSection>
              <h2 className="text-3xl md:text-4xl font-display text-white mb-6">
                검증된 리더 20인만을 위한<br />프라이빗 커뮤니티
              </h2>
              <p className="text-gray-400 mb-12">
                우리는 멤버의 '수'보다 '밀도'를 중요하게 생각합니다.<br />
                서로의 비즈니스 인사이트를 나눌 수 있는 검증된 리더, 단 20분만을 모십니다.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-[#111] p-8 border border-[#222]">
                  <h4 className="text-[#D4AF37] text-sm uppercase tracking-widest mb-4">Qualification</h4>
                  <ul className="space-y-3 text-left">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#D4AF37] mt-1 shrink-0" />
                      <span>유동 자산 <strong className="text-white">100억 원 이상</strong>의 자산가</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#D4AF37] mt-1 shrink-0" />
                      <span>또는 연 매출 <strong className="text-white">100억 원 규모 이상</strong>의 기업가</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-[#111] p-8 border border-[#222]">
                  <h4 className="text-[#D4AF37] text-sm uppercase tracking-widest mb-4">System</h4>
                  <ul className="space-y-3 text-left">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#D4AF37] mt-1 shrink-0" />
                      <span><strong className="text-white">3-Referral System</strong>: 기존 멤버 3인의 추천 필수</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#D4AF37] mt-1 shrink-0" />
                      <span><strong className="text-white">Inner Circle</strong>: 실질적 투자와 비즈니스 기회 창출</span>
                    </li>
                  </ul>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Apply / Footer */}
      <section id="apply" className="py-32 bg-[#0A0A0A]">
        <div className="container mx-auto px-6">
          <FadeInSection>
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <span className="text-[#D4AF37] text-sm tracking-[0.2em] uppercase mb-4 block">Join the 0.1%</span>
                <h2 className="text-4xl md:text-6xl font-display text-white mb-8">
                  2026년 2월,<br />위대한 여정의 시작
                </h2>
                <div className="space-y-6 text-gray-300 font-light mb-12">
                  <p className="flex items-center gap-4">
                    <span className="w-24 text-gray-500 uppercase text-xs tracking-widest">Grand Open</span>
                    <span>2026년 2월 말 (25일 또는 27일 예정)</span>
                  </p>
                  <p className="flex items-center gap-4">
                    <span className="w-24 text-gray-500 uppercase text-xs tracking-widest">Schedule</span>
                    <span>월 1~2회 정기 모임 (화/목 19:00~)</span>
                  </p>
                  <p className="flex items-center gap-4">
                    <span className="w-24 text-gray-500 uppercase text-xs tracking-widest">Location</span>
                    <span>코엑스 인터컨티넨탈 파르나스 (예정)</span>
                  </p>
                </div>

                <div className="border-t border-[#333] pt-8">
                  <h3 className="text-xl text-white font-display mb-4">Contact for Admission</h3>
                  <p className="text-[#D4AF37] text-lg font-bold mb-1">김현아 사무국장</p>
                  <p className="text-gray-400 font-mono text-lg">kkmari0705@gmail.com</p>
                </div>
              </div>

              <div className="bg-[#111] border border-[#222] p-10 lg:p-14 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-end mb-8 border-b border-[#333] pb-8">
                    <span className="text-gray-400 text-sm uppercase tracking-widest">Annual Fee</span>
                    <div className="text-right">
                      <span className="text-4xl md:text-5xl text-white font-display">1,500</span>
                      <span className="text-gray-500 ml-2">만원 (VAT 별도)</span>
                    </div>
                  </div>
                  
                  <div className="mb-10">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="text-[#D4AF37]" size={20} />
                      <h4 className="text-white font-bold">Special Return Benefit</h4>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      과정 이수 및 레벨 테스트 통과 시 <strong className="text-[#D4AF37]">500만 원 장학금(캐시백)</strong> 지급.<br />
                      지급된 장학금은 해외 연수 비용 등으로 활용 가능하여 실질적인 참여 혜택을 극대화합니다.
                    </p>
                  </div>
                </div>

                <Button onClick={() => setIsModalOpen(true)} className="w-full flex justify-center items-center gap-2">
                  신청 및 가입 문의하기 <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-8 border-t border-[#111] text-center text-gray-600 text-xs">
        <p>&copy; 2026 AI Leaders Forum. All Rights Reserved.</p>
      </footer>

      {/* Pop-up Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 0 }}
              className="relative w-full max-w-4xl bg-[#0A0A0A] border border-[#D4AF37] shadow-[0_0_100px_rgba(212,175,55,0.15)] overflow-hidden flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-20 text-gray-400 hover:text-white"
              >
                <X size={24} />
              </button>

              {/* Text Content Side */}
              <div className="p-10 md:p-14 md:w-3/5 flex flex-col justify-center relative">
                 {/* Decorative borders for luxury feel */}
                <div className="absolute top-4 left-4 w-full h-full border-t border-l border-[#D4AF37]/20 pointer-events-none"></div>
                <div className="absolute bottom-4 right-4 w-full h-full border-b border-r border-[#D4AF37]/20 pointer-events-none"></div>

                <h3 className="text-3xl md:text-4xl font-display text-[#D4AF37] mb-8 leading-snug">
                  AI 리더스 포럼의<br/>
                  <span className="text-white">창립 멤버(Founding Member)</span>가<br/>
                  되십시오
                </h3>

                <div className="space-y-4 text-gray-300 font-light mb-8">
                  <p>변화의 파도에 올라탈 준비가 되셨습니까?</p>
                  <p>대한민국 0.1% 리더들과 함께하는<br/>미래 경영의 장으로 귀하를 초대합니다.</p>
                </div>

                <p className="text-xs text-gray-500 mb-8">*초기 모집은 20명 한정으로 조기 마감될 수 있습니다.*</p>

                <div className="border-t border-[#333] pt-8">
                  <h4 className="text-[#D4AF37] text-xl font-bold mb-2">행사 신청 및 가입 문의:</h4>
                  <p className="text-2xl text-white font-display mb-1">김현아 사무국장</p>
                  <a href="mailto:kkmari0705@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-[#D4AF37] transition-colors">
                    <Mail size={16} />
                    <span className="font-mono text-lg">kkmari0705@gmail.com</span>
                  </a>
                </div>
              </div>

              {/* Image Side - Abstract Open Door */}
              <div className="hidden md:block md:w-2/5 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1481277542470-60561ff9a770?q=80&w=2000&auto=format&fit=crop" 
                  alt="Open Door to Light" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}