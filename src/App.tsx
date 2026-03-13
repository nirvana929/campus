import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  User, 
  Briefcase, 
  MapPin, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles,
  ArrowRight,
  Building2,
  Trophy,
  Filter,
  Home,
  ClipboardList,
  Bell,
  X,
  Calendar,
  Users,
  ExternalLink,
  Heart,
  Share2,
  Bookmark,
  Download
} from 'lucide-react';
import { UserProfile, Job, MatchResult } from './types';
import { MOCK_JOBS } from './data/mockJobs';
import { calculateMatch } from './services/matchingService';

// --- Components ---

const Navbar = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) => (
  <nav className="fixed bottom-0 left-0 right-0 z-50 glass h-16 flex items-center px-6 justify-around md:top-0 md:bottom-auto md:h-20 md:px-12 md:justify-between">
    <div className="hidden md:flex items-center gap-2">
      <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
        <Sparkles className="text-white w-6 h-6" />
      </div>
      <span className="font-bold text-xl tracking-tight text-slate-900">校招匹配 Pro</span>
    </div>
    
    <div className="flex items-center gap-8 md:gap-12">
      {[
        { id: 'home', icon: Home, label: '首页' },
        { id: 'jobs', icon: Briefcase, label: '岗位' },
        { id: 'apps', icon: ClipboardList, label: '投递' },
        { id: 'profile', icon: User, label: '我的' }
      ].map((tab) => (
        <button 
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === tab.id ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <tab.icon className="w-6 h-6" />
          <span className="text-[10px] font-bold md:text-xs">{tab.label}</span>
          {activeTab === tab.id && (
            <motion.div layoutId="activeTab" className="absolute -bottom-1 w-1 h-1 bg-indigo-600 rounded-full md:hidden" />
          )}
        </button>
      ))}
    </div>

    <div className="hidden md:flex items-center gap-4">
      <button className="p-2 text-slate-400 hover:text-slate-600 relative">
        <Bell className="w-6 h-6" />
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
      </button>
      <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
        <img src="https://ui-avatars.com/api/?name=User&background=random" alt="Avatar" className="w-full h-full object-cover" />
      </div>
    </div>
  </nav>
);

const JobDetailModal = ({ job, onClose, onApply, isApplied }: { job: Job, onClose: () => void, onApply: () => void, isApplied: boolean }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6 bg-black/40 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      className="bg-white w-full max-w-2xl rounded-t-3xl md:rounded-3xl overflow-hidden max-h-[90vh] flex flex-col"
      onClick={e => e.stopPropagation()}
    >
      <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
        <div className="flex items-center gap-4">
          <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-xl border border-slate-100 object-contain" referrerPolicy="no-referrer" />
          <div>
            <h3 className="font-bold text-lg">{job.title}</h3>
            <p className="text-sm text-slate-500">{job.company} · {job.city}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 bg-slate-50 rounded-full hover:bg-slate-100 transition-colors">
          <X className="w-5 h-5 text-slate-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">薪资范围</p>
            <p className="text-sm font-bold text-orange-600">{job.salary}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">公司规模</p>
            <p className="text-sm font-bold text-slate-700">{job.companySize}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">行业领域</p>
            <p className="text-sm font-bold text-slate-700">{job.industry}</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">发布日期</p>
            <p className="text-sm font-bold text-slate-700">{job.postedDate}</p>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-indigo-600" /> 岗位描述
          </h4>
          <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">{job.description}</p>
        </div>

        <div>
          <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-indigo-600" /> 任职要求
          </h4>
          <ul className="space-y-2">
            {job.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                {req}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {job.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-medium rounded-full border border-indigo-100">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
        <button className="p-4 rounded-2xl border border-slate-200 bg-white text-slate-400 hover:text-red-500 transition-colors">
          <Heart className="w-6 h-6" />
        </button>
        <button 
          onClick={onApply}
          disabled={isApplied}
          className={`flex-1 py-4 rounded-2xl font-bold text-white transition-all shadow-lg ${
            isApplied ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
          }`}
        >
          {isApplied ? '已投递' : '立即投递'}
        </button>
      </div>
    </motion.div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<'landing' | 'onboarding' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState('home');
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    education: '本科',
    major: '',
    preferredCities: [],
    jobDirection: '',
    skills: []
  });
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCity, setFilterCity] = useState('全部');

  // Load profile from localStorage if exists
  useEffect(() => {
    const saved = localStorage.getItem('campus_job_profile');
    if (saved) {
      setProfile(JSON.parse(saved));
      setView('app');
    }
  }, []);

  const matchResults = useMemo(() => {
    let results = calculateMatch(profile, MOCK_JOBS);
    if (searchQuery) {
      results = results.filter(r => 
        r.job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        r.job.company.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (filterCity !== '全部') {
      results = results.filter(r => r.job.city === filterCity);
    }
    return results;
  }, [profile, searchQuery, filterCity]);

  const handleStart = () => setView('onboarding');

  const handleFinishOnboarding = () => {
    localStorage.setItem('campus_job_profile', JSON.stringify(profile));
    setView('app');
  };

  const handleApply = (jobId: string) => {
    if (!appliedJobIds.includes(jobId)) {
      setAppliedJobIds([...appliedJobIds, jobId]);
      setSelectedJob(null);
      // Show success toast (simulated)
    }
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
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0 md:pt-20">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-white"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl shadow-indigo-200 rotate-12"
            >
              <Sparkles className="text-white w-12 h-12" />
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 text-slate-900">
              校招匹配 <span className="text-indigo-600">PRO</span>
            </h1>
            <p className="text-slate-500 max-w-md mb-12 text-lg leading-relaxed">
              为 2026 届毕业生打造的智能求职管家。聚合全网校招，精准画像匹配，让你的第一份工作更出彩。
            </p>
            <div className="flex flex-col gap-4 w-full max-w-xs">
              <button 
                onClick={handleStart}
                className="group relative px-12 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-3"
              >
                立即开启画像 <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="/api/download-source"
                className="px-12 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all flex items-center justify-center gap-3"
                download
              >
                <Download className="w-6 h-6" /> 下载源码 (ZIP)
              </a>
            </div>
            <div className="mt-16 flex gap-8 grayscale opacity-50">
              <Building2 className="w-8 h-8" />
              <Trophy className="w-8 h-8" />
              <Users className="w-8 h-8" />
            </div>
          </motion.div>
        )}

        {view === 'onboarding' && (
          <motion.div 
            key="onboarding"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-xl mx-auto p-6 pt-12"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-slate-900">完善求职画像</h2>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Step {step}/3</span>
            </div>
            
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100">
              {step === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">你的姓名</label>
                    <input 
                      type="text" 
                      placeholder="如何称呼你？"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium"
                      value={profile.name}
                      onChange={e => setProfile({...profile, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">最高学历</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['本科', '硕士', '博士'].map(edu => (
                        <button
                          key={edu}
                          onClick={() => setProfile({...profile, education: edu})}
                          className={`py-4 rounded-2xl font-bold text-sm transition-all ${
                            profile.education === edu 
                              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                          }`}
                        >
                          {edu}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">就读专业</label>
                    <input 
                      type="text" 
                      placeholder="例如：软件工程"
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium"
                      value={profile.major}
                      onChange={e => setProfile({...profile, major: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">岗位方向</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['前端', '后端', '产品', '运营', '算法', '设计'].map(dir => (
                        <button
                          key={dir}
                          onClick={() => setProfile({...profile, jobDirection: dir})}
                          className={`py-4 rounded-2xl font-bold text-sm transition-all ${
                            profile.jobDirection === dir 
                              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                          }`}
                        >
                          {dir}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">意向城市</label>
                    <div className="flex flex-wrap gap-2">
                      {['北京', '上海', '深圳', '杭州', '广州', '西安', '成都'].map(city => (
                        <button
                          key={city}
                          onClick={() => toggleCity(city)}
                          className={`px-5 py-2 rounded-full font-bold text-xs transition-all ${
                            profile.preferredCities.includes(city)
                              ? 'bg-indigo-100 text-indigo-600'
                              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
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
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">核心技能</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'React', 'Vue', 'TypeScript', 'Java', 'Python', 'Spring Boot', 
                        'MySQL', 'Figma', 'Axure', '机器学习', '数据分析', '文案策划'
                      ].map(skill => (
                        <button
                          key={skill}
                          onClick={() => toggleSkill(skill)}
                          className={`px-5 py-2 rounded-full font-bold text-xs transition-all ${
                            profile.skills.includes(skill)
                              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-12 flex gap-4">
                {step > 1 && (
                  <button 
                    onClick={() => setStep(step - 1)}
                    className="flex-1 py-5 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all"
                  >
                    返回
                  </button>
                )}
                <button 
                  onClick={() => step < 3 ? setStep(step + 1) : handleFinishOnboarding()}
                  className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
                >
                  {step === 3 ? '完成并进入' : '继续'}
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'app' && (
          <motion.div 
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto px-6"
          >
            <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
            
            <div className="py-8">
              {activeTab === 'home' && (
                <div className="space-y-8">
                  <header className="flex justify-between items-center">
                    <div>
                      <h2 className="text-3xl font-black text-slate-900">你好，{profile.name} 👋</h2>
                      <p className="text-slate-400 font-medium">今天有 {matchResults.length} 个新岗位适合你</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold">
                      <Trophy className="w-4 h-4" /> 匹配度领先 85% 同学
                    </div>
                  </header>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                      <div className="relative">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
                        <input 
                          type="text" 
                          placeholder="搜索公司、岗位或技能..."
                          className="w-full pl-16 pr-6 py-5 rounded-[2rem] bg-white border-none shadow-xl shadow-slate-200/50 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                          value={searchQuery}
                          onChange={e => setSearchQuery(e.target.value)}
                        />
                      </div>

                      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {['全部', '北京', '上海', '深圳', '杭州', '西安'].map(city => (
                          <button 
                            key={city}
                            onClick={() => setFilterCity(city)}
                            className={`px-6 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                              filterCity === city ? 'bg-indigo-600 text-white' : 'bg-white text-slate-400 hover:bg-slate-100'
                            }`}
                          >
                            {city}
                          </button>
                        ))}
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-indigo-600" /> 智能推荐
                        </h3>
                        {matchResults.map((result) => (
                          <motion.div 
                            key={result.job.id}
                            layoutId={result.job.id}
                            onClick={() => setSelectedJob(result.job)}
                            className="group bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-100/30 transition-all cursor-pointer flex gap-4 items-center"
                          >
                            <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                              <img src={result.job.logo} alt={result.job.company} className="w-10 h-10 object-contain" referrerPolicy="no-referrer" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start">
                                <h4 className="font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">{result.job.title}</h4>
                                <span className="text-xs font-black text-orange-600">{result.job.salary}</span>
                              </div>
                              <p className="text-xs text-slate-400 font-bold mb-3">{result.job.company} · {result.job.city}</p>
                              <div className="flex gap-2">
                                {result.matchedTags.slice(0, 3).map(tag => (
                                  <span key={tag} className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-md">
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <div className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg">
                                {result.score}% 匹配
                              </div>
                              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
                        <h3 className="font-black text-slate-900 mb-4">求职进度</h3>
                        <div className="space-y-4">
                          {[
                            { label: '已投递', count: appliedJobIds.length, color: 'bg-blue-500' },
                            { label: '待面试', count: 0, color: 'bg-orange-500' },
                            { label: '已录用', count: 0, color: 'bg-green-500' }
                          ].map(item => (
                            <div key={item.label} className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${item.color}`} />
                                <span className="text-sm font-bold text-slate-500">{item.label}</span>
                              </div>
                              <span className="text-sm font-black text-slate-900">{item.count}</span>
                            </div>
                          ))}
                        </div>
                        <button className="w-full mt-6 py-3 rounded-xl bg-slate-50 text-slate-400 text-xs font-bold hover:bg-slate-100 transition-all">
                          查看全部申请
                        </button>
                      </div>

                      <div className="bg-indigo-600 p-6 rounded-[2rem] text-white shadow-xl shadow-indigo-200">
                        <h3 className="font-black mb-2 flex items-center gap-2">
                          <Trophy className="w-5 h-5" /> 简历竞争力
                        </h3>
                        <div className="h-2 bg-white/20 rounded-full overflow-hidden mb-4">
                          <div className="h-full bg-white w-3/4" />
                        </div>
                        <p className="text-xs text-indigo-100 leading-relaxed font-medium">
                          你的技能标签覆盖了当前 75% 的热门岗位要求。建议补充 “分布式系统” 相关经验。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'jobs' && (
                <div className="space-y-6">
                   <h2 className="text-3xl font-black text-slate-900">全部岗位</h2>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                     {MOCK_JOBS.map(job => (
                       <div 
                        key={job.id} 
                        onClick={() => setSelectedJob(job)}
                        className="bg-white p-6 rounded-[2rem] border border-slate-100 hover:shadow-xl transition-all cursor-pointer"
                       >
                         <div className="flex justify-between items-start mb-4">
                           <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-xl object-contain border border-slate-50" referrerPolicy="no-referrer" />
                           <span className="text-xs font-black text-orange-600">{job.salary}</span>
                         </div>
                         <h4 className="font-bold text-slate-900 mb-1">{job.title}</h4>
                         <p className="text-xs text-slate-400 font-bold mb-4">{job.company} · {job.city}</p>
                         <div className="flex flex-wrap gap-2">
                           {job.tags.slice(0, 3).map(tag => (
                             <span key={tag} className="px-2 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-md">
                               {tag}
                             </span>
                           ))}
                         </div>
                       </div>
                     ))}
                   </div>
                </div>
              )}

              {activeTab === 'apps' && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-black text-slate-900">投递记录</h2>
                  {appliedJobIds.length > 0 ? (
                    <div className="space-y-4">
                      {appliedJobIds.map(id => {
                        const job = MOCK_JOBS.find(j => j.id === id);
                        if (!job) return null;
                        return (
                          <div key={id} className="bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-xl object-contain border border-slate-50" referrerPolicy="no-referrer" />
                              <div>
                                <h4 className="font-bold text-slate-900">{job.title}</h4>
                                <p className="text-xs text-slate-400 font-bold">{job.company} · {job.city}</p>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded-full">已投递</span>
                              <span className="text-[10px] text-slate-300 font-bold">2024-03-13</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-20">
                      <ClipboardList className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                      <p className="text-slate-400 font-bold">暂无投递记录</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'profile' && (
                <div className="max-w-2xl mx-auto space-y-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 text-center">
                    <div className="w-24 h-24 rounded-[2rem] bg-indigo-100 mx-auto mb-6 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                      <img src="https://ui-avatars.com/api/?name=User&background=random" alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900">{profile.name}</h3>
                    <p className="text-slate-400 font-bold mb-6">{profile.education} · {profile.major}</p>
                    <div className="flex justify-center gap-4">
                      <button className="px-6 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all">编辑简历</button>
                      <button className="px-6 py-2 rounded-xl border border-slate-200 text-slate-400 text-xs font-bold hover:bg-slate-50 transition-all">隐私设置</button>
                    </div>
                  </div>

                  <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden">
                    {[
                      { icon: Bookmark, label: '我的收藏', count: 0 },
                      { icon: Calendar, label: '面试日程', count: 0 },
                      { icon: Bell, label: '消息通知', count: 2 },
                      { icon: Share2, label: '推荐给好友', count: null }
                    ].map((item, i) => (
                      <button key={i} className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-all border-b border-slate-50 last:border-none">
                        <div className="flex items-center gap-4">
                          <item.icon className="w-5 h-5 text-slate-400" />
                          <span className="font-bold text-slate-700">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.count !== null && <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg">{item.count}</span>}
                          <ChevronRight className="w-4 h-4 text-slate-300" />
                        </div>
                      </button>
                    ))}
                  </div>

                  <button 
                    onClick={() => { localStorage.removeItem('campus_job_profile'); window.location.reload(); }}
                    className="w-full py-5 rounded-2xl font-bold text-red-400 hover:bg-red-50 transition-all"
                  >
                    退出登录
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedJob && (
          <JobDetailModal 
            job={selectedJob} 
            onClose={() => setSelectedJob(null)} 
            onApply={() => handleApply(selectedJob.id)}
            isApplied={appliedJobIds.includes(selectedJob.id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
