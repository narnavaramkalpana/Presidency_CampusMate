import { useState } from 'react';
import AIChatModal from '../components/AIChatModal';
import {
  Sparkles,
  ShieldCheck,
  Award,
  ExternalLink,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Cpu,
  GraduationCap,
  DollarSign,
  Home as HomeIcon,
  Bus,
  Briefcase,
  Compass
} from 'lucide-react';
import { categories } from '../data/universityDatabase';
import type { PageProps } from '@/types';

export default function CampusMateAssistant({ initialQuery, onOpenMap, setActivePage, onAskAI }: PageProps) {
  const [selectedQuickQuestion, setSelectedQuickQuestion] = useState(initialQuery || '');

  const quickPromptTopics = [
    {
      category: 'Admissions & Cutoffs',
      icon: GraduationCap,
      color: 'text-blue-600 bg-blue-50 border-blue-200 dark:bg-blue-900/40 dark:border-blue-800 dark:text-blue-300',
      questions: [
        'What is the eligibility for B.Tech CSE?',
        'What are the KCET/COMEDK cutoffs for 2025?',
        'How to apply online for 2026-27?',
        'What documents are needed for admission?',
        'Is there a management quota?'
      ]
    },
    {
      category: 'Fees & Scholarships',
      icon: DollarSign,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200 dark:bg-emerald-900/40 dark:border-emerald-800 dark:text-emerald-300',
      questions: [
        'What is the fee structure for B.Tech CSE DevOps?',
        'What are the scholarships for 90%+ students?',
        'What are the hostel and mess fees?',
        'What payment modes are accepted?',
        'Is there a fee refund policy?'
      ]
    },
    {
      category: 'Hostels & Transport',
      icon: HomeIcon,
      color: 'text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-900/40 dark:border-amber-800 dark:text-amber-300',
      questions: [
        'What hostel facilities are available?',
        'What are the hostel fees for AC/Non-AC?',
        'Does the university provide bus transportation?',
        'What are the bus routes and timings?',
        'Is there a transport fee waiver?'
      ]
    },
    {
      category: 'Placements & Careers',
      icon: Briefcase,
      color: 'text-purple-600 bg-purple-50 border-purple-200 dark:bg-purple-900/40 dark:border-purple-800 dark:text-purple-300',
      questions: [
        'What was the highest placement package?',
        'What is the average salary package?',
        'Which companies visit for placements?',
        'Are internships guaranteed?',
        'What is the placement percentage?'
      ]
    },
    {
      category: 'Campus Facilities',
      icon: Cpu,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200 dark:bg-indigo-900/40 dark:border-indigo-800 dark:text-indigo-300',
      questions: [
        'Where is the central library located?',
        'What sports facilities are available?',
        'Where is the cafeteria located?',
        'What labs are available for CSE students?',
        'Is there a medical clinic on campus?'
      ]
    },
    {
      category: 'Campus Navigation',
      icon: Compass,
      color: 'text-rose-600 bg-rose-50 border-rose-200 dark:bg-rose-900/40 dark:border-rose-800 dark:text-rose-300',
      questions: [
        'Where is the admission office located?',
        'How to reach Presidency University?',
        'Where is the main entrance?',
        'What are the campus timings?',
        'Is there a campus map?'
      ]
    }
  ];

  const handleQuickQuestion = (question: string) => {
    setSelectedQuickQuestion(question);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="max-w-4xl space-y-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#091b33] to-[#163e72] flex items-center justify-center shadow-xl">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white font-serif tracking-tight">
              College FAQ Chatbot
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
              Your 24/7 verified assistant for Presidency University Bengaluru. Ask about admissions, fees, hostels, placements, and campus navigation.
            </p>
          </div>
        </div>

        {/* AI Chat Modal - Full Page Mode */}
        <AIChatModal
          isOpen={true}
          fullPageMode={true}
          initialQuery={initialQuery}
          onOpenMap={onOpenMap}
          onClose={() => {}}
        />
      </div>

      {/* Quick Prompt Categories */}
      <div className="space-y-8">
        {quickPromptTopics.map((topic, idx) => (
          <section key={idx} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${topic.color}`}>
                <topic.icon className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{topic.category}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {topic.questions.map((q, qIdx) => (
                <button
                  key={qIdx}
                  onClick={() => handleQuickQuestion(q)}
                  className={`p-4 rounded-xl border transition-all hover:shadow-md cursor-pointer text-left ${
                    selectedQuickQuestion === q
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-lg ring-2 ring-blue-500/20'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-300 dark:hover:border-blue-600'
                  }`}
                >
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{q}</p>
                </button>
              ))}
            </div>
          </section>
        ))}

        {/* Popular Categories Chips */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-500" />
            Popular FAQ Categories
          </h3>
          <div className="flex flex-wrap gap-2">
            {categories.slice(0, 16).map((cat, idx) => (
              <button
                key={idx}
                onClick={() => {
                  handleQuickQuestion(`Tell me about ${cat}`);
                }}
                className="px-3 py-1.5 text-xs font-medium rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 transition cursor-pointer"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}