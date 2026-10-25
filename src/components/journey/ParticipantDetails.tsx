import React, { useState } from 'react';
import { ArrowRight, Shield, AlertCircle } from 'lucide-react';
import { ParticipantData, TopicConfig, TopicId } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface ParticipantDetailsProps {
  topic: TopicConfig;
  onSelectTopic: (topic: TopicId) => void;
  onSubmit: (data: Partial<ParticipantData>) => void;
  initialData?: Partial<ParticipantData>;
}

export const ParticipantDetails: React.FC<ParticipantDetailsProps> = ({
  topic,
  onSelectTopic,
  onSubmit,
  initialData = {},
}) => {
  const { t, language } = useLanguage();
  const [name, setName] = useState(initialData.name || '');
  const [age, setAge] = useState(initialData.age ? String(initialData.age) : '');
  const [occupation, setOccupation] = useState(initialData.occupation || '');
  const [education, setEducation] = useState(initialData.education || '');
  const [city, setCity] = useState(initialData.city || '');
  const [experienceLevel, setExperienceLevel] = useState(initialData.experienceLevel || 'Informed Consumer');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !age || !occupation || !education || !city.trim()) {
      setErrorMessage(
        language === 'hi'
          ? 'कृपया आगे बढ़ने से पहले सभी आवश्यक फ़ील्ड भरें।'
          : 'Almost there! Please complete the highlighted fields.'
      );
      return;
    }

    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum < 10 || ageNum > 110) {
      setErrorMessage(
        language === 'hi'
          ? 'कृपया 10 से 110 के बीच एक मान्य आयु दर्ज करें।'
          : 'Please enter a valid age between 10 and 110.'
      );
      return;
    }

    setErrorMessage(null);
    onSubmit({
      name: name.trim(),
      age: ageNum,
      occupation,
      education,
      city: city.trim(),
      experienceLevel,
      topic: topic.id,
    });
  };

  return (
    <div className="py-10 sm:py-16 px-4 max-w-2xl mx-auto animate-fadeIn">
      {/* Header Container */}
      <div className="text-center space-y-3 mb-10">
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider"
          style={{
            backgroundColor: topic.theme.badgeBg,
            color: topic.theme.badgeText,
          }}
        >
          <span>{topic.emoji}</span>
          <span>{topic.title}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          {t('beforeBegin')}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
          {t('beforeBeginSub')}
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-xl space-y-6"
      >
        {/* Error Alert if validation fails */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-3 animate-shake">
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Selected Topic Bar */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{topic.emoji}</span>
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                {t('selectedTopic')}
              </p>
              <p className="text-sm font-bold text-slate-900">{topic.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span>{t('switchTopic')}</span>
            <button
              type="button"
              onClick={() => onSelectTopic('food')}
              className={`p-1 rounded ${topic.id === 'food' ? 'font-bold underline' : 'hover:text-slate-800'}`}
            >
              🥗
            </button>
            <button
              type="button"
              onClick={() => onSelectTopic('health')}
              className={`p-1 rounded ${topic.id === 'health' ? 'font-bold underline' : 'hover:text-slate-800'}`}
            >
              🧬
            </button>
            <button
              type="button"
              onClick={() => onSelectTopic('eco')}
              className={`p-1 rounded ${topic.id === 'eco' ? 'font-bold underline' : 'hover:text-slate-800'}`}
            >
              🌱
            </button>
          </div>
        </div>

        {/* Name Field */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            {t('yourName')} <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={language === 'hi' ? 'उदा. आरव शर्मा' : 'e.g. Aarav Sharma'}
            className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Age and City row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              {t('age')} <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              required
              min={10}
              max={110}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="e.g. 21"
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              {t('city')} <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={language === 'hi' ? 'उदा. मुंबई, दिल्ली, पुणे' : 'e.g. Mumbai, Pune, Delhi'}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Occupation and Education row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              {t('occupation')} <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            >
              <option value="">{t('selectOccupation')}</option>
              <option value="Student">{t('student')}</option>
              <option value="Working Professional">{t('workingProfessional')}</option>
              <option value="Self-employed">{t('selfEmployed')}</option>
              <option value="Homemaker">{t('homemaker')}</option>
              <option value="Other">{t('other')}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              {t('education')} <span className="text-rose-500">*</span>
            </label>
            <select
              required
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            >
              <option value="">{t('selectEducation')}</option>
              <option value="School">{t('school')}</option>
              <option value="Undergraduate">{t('undergraduate')}</option>
              <option value="Postgraduate">{t('postgraduate')}</option>
              <option value="Other">{t('other')}</option>
            </select>
          </div>
        </div>

        {/* Experience / Knowledge Level */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            {t('challengeLevel')}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { id: 'Curious Beginner', label: t('beginner'), desc: t('curiousLearner') },
              { id: 'Informed Consumer', label: t('standard'), desc: t('everydayConsumer') },
              { id: 'Knowledge Seeker', label: t('advanced'), desc: t('scienceSeeker') },
            ].map((lvl) => {
              const isSelected = experienceLevel === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setExperienceLevel(lvl.id)}
                  className={`p-3 rounded-2xl text-left border-2 transition-all ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-bold shadow-xs'
                      : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  <span className="block text-xs font-black">{lvl.label}</span>
                  <span className="text-[10px] text-slate-500 font-normal">{lvl.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Privacy Assurance Banner */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 text-xs text-slate-500 flex items-start gap-2.5">
          <Shield className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            <strong>Data Privacy:</strong> {t('privacyNotice')}
          </span>
        </div>

        {/* Submit Continue Button */}
        <button
          type="submit"
          className="w-full py-4 px-6 rounded-2xl text-white font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
          style={{ backgroundColor: topic.theme.primary }}
        >
          <span>{t('continuePreTest')}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
};
