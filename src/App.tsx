import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  User, 
  Briefcase, 
  MapPin, 
  GraduationCap, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles,
  ArrowRight,
  Building2,
  Trophy,
  Filter
} from 'lucide-react';
import { UserProfile, Job, MatchResult } from './types';
import { MOCK_JOBS } from './data/mockJobs';
import { calculateMatch } from './services/matchingService';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center px-6 justify-between">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
        <Sparkles className="text-white w-5 h-5" />
      </div>
      <span className="font-bold text-lg tracking-tight">校招匹配平台</span>
    </div>
    <div className="flex items-center gap-4">
      <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">首页</button>
      <button className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">岗位库</button>
      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
        <User className="w-4 h-4 text-slate-500" />
      </div>
    </div>
  </nav>
);

const StepIndicator = ({ currentStep }: { currentStep: number }) => (
  <div className="flex items-center gap-2 mb-8">
    {[1, 2, 3].map((step) => (
      <React.Fragment key={step}>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
          currentStep >= step ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
        }`}>
          {currentStep > step ? <CheckCircle2 className="w-4 h-4" /> : step}
        </div>
        {step < 3 && <div className={`h-0.5 w-8 rounded ${currentStep > step ? 'bg-indigo-600' : 'bg-slate-200'}`} />}
      </React.Fragment>
    ))}
  </div>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'landing' | 'onboarding' | 'dashboard'>('landing');
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    education: '本科',
    major: '',
    preferredCities: [],
    jobDirection: '',
    skills: []
  });

  const matchResults = useMemo(() => {
    if (view !== 'dashboard') return [];
    return calculateMatch(profile, MOCK_JOBS);
  }, [view, profile]);

  const handleStart = () => setView('onboarding');

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1);
    else setView('dashboard');
  };

  const toggleCity = (city: string) => {
    setProfile(prev => ({
      ...prev,
      preferredCities: prev.preferredCities.includes(city)
        ? prev.preferredCities.filter(c => c !== city)
        : [...prev.preferredCities, city]
    }));
  };

  const toggleSkill = (skill: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  return (
    <div className="min-h-screen font-sans">
      <Navbar />

      <main className="pt-24 pb-12 px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div 
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-20"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium mb-6">
                <Trophy className="w-4 h-4" />
                <span>2026 届校招季正式开启</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-slate-900 leading-tight">
                告别海投，<br />
                <span className="text-indigo-600">精准匹配</span>你的理想岗位
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
                基于 AI 算法与用户画像，为大学生聚合全网优质校招信息，
                实现岗位要求与个人技能的深度匹配。
              </p>
              <button 
                onClick={handleStart}
                className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center gap-2 mx-auto shadow-lg shadow-indigo-200"
              >
                开启精准匹配 <ArrowRight className="w-5 h-5" />
              </button>

              <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                {[
                  { icon: Search, title: '信息聚合', desc: '整合各大厂、独角兽校招官网信息，告别多平台跳转。' },
                  { icon: Sparkles, title: '智能匹配', desc: '多维度画像对比，基于标签重合度推荐最适合你的岗位。' },
                  { icon: Briefcase, title: '直观验证', desc: '清晰展示匹配得分与关键因子，让每一次投递都有据可依。' }
                ].map((feature, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'onboarding' && (
            <motion.div 
              key="onboarding"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-xl mx-auto"
            >
              <StepIndicator currentStep={step} />
              
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold mb-2">基础背景</h2>
                    <p className="text-slate-500 text-sm mb-6">让我们先了解你的基本学业情况</p>
                    
                    <div>
                      <label className="block text-sm font-semibold mb-2">姓名</label>
                      <input 
                        type="text" 
                        placeholder="输入你的姓名"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        value={profile.name}
                        onChange={e => setProfile({...profile, name: e.target.value})}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">学历</label>
                      <div className="grid grid-cols-3 gap-3">
                        {['本科', '硕士', '博士'].map(edu => (
                          <button
                            key={edu}
                            onClick={() => setProfile({...profile, education: edu})}
                            className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                              profile.education === edu 
                                ? 'bg-indigo-600 border-indigo-600 text-white' 
                                : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                            }`}
                          >
                            {edu}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">专业</label>
                      <input 
                        type="text" 
                        placeholder="例如：计算机科学与技术"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                        value={profile.major}
                        onChange={e => setProfile({...profile, major: e.target.value})}
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold mb-2">求职意向</h2>
                    <p className="text-slate-500 text-sm mb-6">你希望在哪些城市从事什么方向的工作？</p>

                    <div>
                      <label className="block text-sm font-semibold mb-2">岗位方向</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['前端', '后端', '产品', '运营', '算法', '设计'].map(dir => (
                          <button
                            key={dir}
                            onClick={() => setProfile({...profile, jobDirection: dir})}
                            className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                              profile.jobDirection === dir 
                                ? 'bg-indigo-600 border-indigo-600 text-white' 
                                : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                            }`}
                          >
                            {dir}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">意向城市 (可多选)</label>
                      <div className="flex flex-wrap gap-2">
                        {['北京', '上海', '深圳', '杭州', '广州', '西安', '成都'].map(city => (
                          <button
                            key={city}
                            onClick={() => toggleCity(city)}
                            className={`px-4 py-2 rounded-full border text-xs font-medium transition-all ${
                              profile.preferredCities.includes(city)
                                ? 'bg-indigo-100 border-indigo-600 text-indigo-600'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                            }`}
                          >
                            {city}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold mb-2">技能标签</h2>
                    <p className="text-slate-500 text-sm mb-6">选择你擅长的技能，这将极大影响匹配结果</p>

                    <div className="flex flex-wrap gap-2">
                      {[
                        'React', 'Vue', 'TypeScript', 'Java', 'Python', 'Spring Boot', 
                        'MySQL', 'Figma', 'Axure', '机器学习', '数据分析', '文案策划',
                        'C++', 'Linux', 'Node.js', 'Go'
                      ].map(skill => (
                        <button
                          key={skill}
                          onClick={() => toggleSkill(skill)}
                          className={`px-4 py-2 rounded-full border text-xs font-medium transition-all ${
                            profile.skills.includes(skill)
                              ? 'bg-indigo-600 border-indigo-600 text-white'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
                          }`}
                        >
                          {skill}
                        </button>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 mt-4">
                      <p className="text-xs text-indigo-700 leading-relaxed">
                        💡 提示：技能标签与岗位要求的重合度越高，匹配分值越高。
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-10 flex gap-4">
                  {step > 1 && (
                    <button 
                      onClick={() => setStep(step - 1)}
                      className="flex-1 py-4 rounded-xl font-bold border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all"
                    >
                      上一步
                    </button>
                  )}
                  <button 
                    onClick={handleNextStep}
                    disabled={step === 1 && !profile.name}
                    className="flex-[2] bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {step === 3 ? '生成匹配结果' : '下一步'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'dashboard' && (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">匹配结果</h2>
                  <p className="text-slate-500">基于你的画像，我们为你推荐了 Top 5 岗位</p>
                </div>
                <button 
                  onClick={() => { setView('onboarding'); setStep(1); }}
                  className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                  <Filter className="w-4 h-4" /> 修改画像
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: User Profile Summary */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center">
                        <User className="w-8 h-8 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl">{profile.name || '求职者'}</h3>
                        <p className="text-sm text-slate-500">{profile.education} · {profile.major}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-sm">
                        <Briefcase className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-600">意向：{profile.jobDirection}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-600">{profile.preferredCities.join('、') || '全国'}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {profile.skills.map(s => (
                          <span key={s} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] rounded-md font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-200">
                    <h4 className="font-bold mb-2 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" /> 匹配逻辑说明
                    </h4>
                    <p className="text-xs text-indigo-100 leading-relaxed opacity-90">
                      我们的算法根据以下权重进行计算：<br />
                      • 岗位方向匹配 (40%)<br />
                      • 意向城市匹配 (20%)<br />
                      • 技能标签重合度 (30%)<br />
                      • 专业背景关联 (10%)
                    </p>
                  </div>
                </div>

                {/* Right: Job List */}
                <div className="lg:col-span-2 space-y-4">
                  {matchResults.map((result, idx) => (
                    <motion.div 
                      key={result.job.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer relative overflow-hidden"
                    >
                      {/* Match Score Badge */}
                      <div className="absolute top-0 right-0 px-4 py-2 bg-indigo-50 text-indigo-600 font-bold text-sm rounded-bl-2xl">
                        {result.score}% 匹配
                      </div>

                      <div className="flex gap-4">
                        <div className="w-14 h-14 rounded-xl border border-slate-100 flex items-center justify-center bg-white shrink-0">
                          <img 
                            src={result.job.logo} 
                            alt={result.job.company} 
                            className="w-10 h-10 object-contain"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${result.job.company}&background=random`;
                            }}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-lg group-hover:text-indigo-600 transition-colors">
                              {result.job.title}
                            </h3>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                            <span className="font-medium text-slate-700">{result.job.company}</span>
                            <span>|</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {result.job.city}</span>
                            <span>|</span>
                            <span className="text-orange-600 font-semibold">{result.job.salary}</span>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {result.job.tags.map(tag => (
                              <span 
                                key={tag} 
                                className={`px-2 py-1 rounded-md text-[10px] font-medium ${
                                  result.matchedTags.includes(tag) 
                                    ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' 
                                    : 'bg-slate-50 text-slate-500 border border-slate-100'
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                            <div className="flex items-center gap-1 text-[10px] text-indigo-600 font-medium">
                              <CheckCircle2 className="w-3 h-3" />
                              匹配因子：{result.matchedTags.slice(0, 3).join('、')}等
                            </div>
                            <button className="text-sm font-bold text-indigo-600 flex items-center gap-1 hover:gap-2 transition-all">
                              查看详情 <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {matchResults.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="w-8 h-8 text-slate-300" />
                      </div>
                      <p className="text-slate-500">暂无完全匹配的岗位，建议调整画像标签</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-20 py-12 border-t border-slate-100 text-center">
        <p className="text-slate-400 text-sm">© 2026 校园求职信息聚合与匹配平台 MVP Demo</p>
        <p className="text-slate-300 text-[10px] mt-2">基于 AI 算法驱动的精准校招服务</p>
      </footer>
    </div>
  );
}
