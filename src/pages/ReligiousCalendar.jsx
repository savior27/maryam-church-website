import { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  Layers,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useDocumentTitle } from '../hooks';
import SectionHeading from '../components/SectionHeading';
import EventCard from '../components/EventCard';
import PageHero from '../components/PageHero';
import NoticeBanner from '../components/NoticeBanner';
import events from '../data/events';
import { getLocalizedField, parseDateSafe } from '../utils';

const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_AM = ['እሁድ', 'ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'አርብ', 'ቅዳሜ'];
const WEEKDAYS_OM = ['Dil', 'Wii', 'Kib', 'Roo', 'Kam', 'Jim', 'San'];

const MONTH_NAMES_AM = [
  'ጃንዋሪ (ጥር)', 'ፌብሩዋሪ (የካቲት)', 'ማርች (መጋቢት)', 'ኤፕሪል (ሚያዝያ)',
  'ሜይ (ግንቦት)', 'ጁን (ሰኔ)', 'ጁላይ (ሐምሌ)', 'ኦገስት (ነሐሴ)',
  'ሴፕቴምበር (መስከረም)', 'ኦክቶበር (ጥቅምት)', 'ኖቬምበር (ሕዳር)', 'ዲሴምበር (ታኅሣሥ)',
];

const MONTH_NAMES_OM = [
  'Amajjii', 'Guraandhala', 'Bitooteessa', 'Elba',
  'Caamsaa', 'Waxabajjii', 'Adooleessa', 'Hagayya',
  'Fuulbana', 'Onkololeessa', 'Sadaasa', 'Muddee',
];

const EVENT_COLORS = {
  feast: 'bg-burgundy',
  fast: 'bg-green-deep',
  saint: 'bg-gold',
  event: 'bg-charcoal',
};

const QUICK_JUMPS = [
  { year: 2025, month: 8, en: 'Meskel (Sep 2025)', am: 'መስቀል (መስከረም 2018)', om: 'Masqala (Fuulbana 2025)' },
  { year: 2026, month: 0, en: 'Timkat (Jan 2026)', am: 'ጥምቀት (ጥር 2018)', om: 'Ximqata (Amajjii 2026)' },
  { year: 2026, month: 1, en: 'Great Lent (Feb 2026)', am: 'ዓቢይ ጾም (የካቲት 2018)', om: 'Sooma Guddaa (Gur 2026)' },
  { year: 2026, month: 3, en: 'Fasika (Apr 2026)', am: 'ፋሲካ (ሚያዝያ 2018)', om: 'Faasikaa (Elba 2026)' },
  { year: 2026, month: 10, en: 'Hidar Tsion (Nov 2026)', am: 'ኅዳር ጽዮን (ኅዳር 2019)', om: 'Maariyaam Tsiyoon (Sad 2026)' },
  { year: 2027, month: 0, en: 'Genna (Jan 2027)', am: 'ገና (ታኅሣሥ 2019)', om: 'Qillee (Amajjii 2027)' },
];

function getYearMonthPrefix(year, monthZeroIndexed) {
  const monthPadded = String(monthZeroIndexed + 1).padStart(2, '0');
  return `${year}-${monthPadded}`;
}

function isEventOnDay(event, dateStr) {
  if (!event || !dateStr) return false;
  if (event.date === dateStr) return true;
  if (event.endDate) {
    return dateStr >= event.date && dateStr <= event.endDate;
  }
  return false;
}

function isEventInMonth(event, year, monthZeroIndexed) {
  if (!event) return false;
  const daysInMonth = new Date(year, monthZeroIndexed + 1, 0).getDate();
  const monthStart = `${getYearMonthPrefix(year, monthZeroIndexed)}-01`;
  const monthEnd = `${getYearMonthPrefix(year, monthZeroIndexed)}-${String(daysInMonth).padStart(2, '0')}`;

  const eventStart = event.date;
  const eventEnd = event.endDate || event.date;

  return eventStart <= monthEnd && eventEnd >= monthStart;
}

/**
 * ReligiousCalendar Page
 *
 * Interactive liturgical calendar featuring month navigation, visual calendar
 * grid with event type dot indicators, synchronized mobile list view, and event cards.
 * Fully localized in English, Amharic, and Afaan Oromo.
 */
export default function ReligiousCalendar() {
  const { t, currentLanguage } = useLanguage();
  useDocumentTitle(t('nav.calendar') || 'Religious Calendar');

  const [currentDate, setCurrentDate] = useState(() => {
    const now = new Date();
    if (events.some((e) => isEventInMonth(e, now.getFullYear(), now.getMonth()))) {
      return new Date(now.getFullYear(), now.getMonth(), 1);
    }
    const todayStr = `${getYearMonthPrefix(now.getFullYear(), now.getMonth())}-${String(now.getDate()).padStart(2, '0')}`;
    const upcoming = events.find((e) => (e.endDate || e.date) >= todayStr) || events[events.length - 1];
    const parsed = parseDateSafe(upcoming?.date);
    if (parsed) {
      return new Date(parsed.getFullYear(), parsed.getMonth(), 1);
    }
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [selectedDay, setSelectedDay] = useState(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    setSelectedDay(null);
  };

  const handleSetToday = () => {
    const now = new Date();
    setCurrentDate(new Date(now.getFullYear(), now.getMonth(), 1));
    setSelectedDay(now.getDate());
  };

  const handleJumpTo = (jumpYear, jumpMonth) => {
    setCurrentDate(new Date(jumpYear, jumpMonth, 1));
    setSelectedDay(null);
  };

  const monthName =
    currentLanguage === 'am'
      ? `${MONTH_NAMES_AM[month]} ${year}`
      : currentLanguage === 'om'
      ? `${MONTH_NAMES_OM[month]} ${year}`
      : currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const monthEvents = useMemo(() => {
    return events.filter((e) => isEventInMonth(e, year, month));
  }, [year, month]);

  const displayedEvents = useMemo(() => {
    if (selectedDay === null) {
      return monthEvents;
    }
    const targetDateStr = `${getYearMonthPrefix(year, month)}-${String(selectedDay).padStart(2, '0')}`;
    return events.filter((e) => isEventOnDay(e, targetDateStr));
  }, [monthEvents, selectedDay, year, month]);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const today = useMemo(() => new Date(), []);
  const isCurrentMonthThisMonth =
    today.getFullYear() === year && today.getMonth() === month;

  const calendarCells = useMemo(() => {
    const cells = [];

    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      cells.push({
        day: dayNum,
        isCurrentMonth: false,
        key: `prev-${dayNum}`,
      });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${getYearMonthPrefix(year, month)}-${String(d).padStart(2, '0')}`;
      const dayEvents = events.filter((e) => isEventOnDay(e, dateStr));
      const isToday = isCurrentMonthThisMonth && today.getDate() === d;
      const isSelected = selectedDay === d;

      cells.push({
        day: d,
        dateStr,
        isCurrentMonth: true,
        isToday,
        isSelected,
        events: dayEvents,
        key: `current-${d}`,
      });
    }

    const totalCells = cells.length;
    const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    for (let j = 1; j <= remaining; j++) {
      cells.push({
        day: j,
        isCurrentMonth: false,
        key: `next-${j}`,
      });
    }

    return cells;
  }, [year, month, daysInMonth, firstDayOfWeek, daysInPrevMonth, isCurrentMonthThisMonth, today, selectedDay]);

  const weekdays =
    currentLanguage === 'am'
      ? WEEKDAYS_AM
      : currentLanguage === 'om'
      ? WEEKDAYS_OM
      : WEEKDAYS_EN;

  const legendItems = [
    { type: 'feast', label: t('calendar.feastDay') || 'Feast Day', dotColor: 'bg-burgundy' },
    { type: 'fast', label: t('calendar.fastingPeriod') || 'Fasting Period', dotColor: 'bg-green-deep' },
    { type: 'saint', label: t('calendar.saintsDay') || "Saint's Day", dotColor: 'bg-gold' },
    { type: 'event', label: t('calendar.churchEvent') || 'Church Event', dotColor: 'bg-charcoal' },
  ];

  const getTypeLabel = (type) => {
    if (type === 'feast') return t('calendar.feastDay') || 'Feast Day';
    if (type === 'fast') return t('calendar.fastingPeriod') || 'Fasting Period';
    if (type === 'saint') return t('calendar.saintsDay') || "Saint's Day";
    return t('calendar.churchEvent') || 'Church Event';
  };

  return (
    <div className="bg-ivory min-h-screen">
      <PageHero
        title={t('calendar.title') || 'Religious Calendar'}
        subtitle={t('calendar.subtitle')}
        breadcrumbLabel={t('nav.calendar') || 'Religious Calendar'}
        backgroundImage="https://images.unsplash.com/photo-1548625361-1959779df340?w=1920"
        imageAlt="Ethiopian Orthodox liturgical feast cross and scripture"
      />

      {/* Main Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          label={t('calendar.label') || 'Liturgical Seasons & Commemorations'}
          title={t('calendar.title') || 'Church Calendar & Feast Days'}
          subtitle={
            t('calendar.subtitle') ||
            'Explore annual holy feast days, canonical fasting periods, and saintly memorials observed in the Ethiopian Orthodox Tewahedo Church tradition.'
          }
        />

        {/* Quick Season Navigation Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-charcoal/70 mr-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-gold-dark" aria-hidden="true" />
            {t('calendar.quickJump') || 'Quick Jump:'}
          </span>
          {QUICK_JUMPS.map((jump) => {
            const isCurrent = year === jump.year && month === jump.month;
            const label =
              currentLanguage === 'am'
                ? jump.am
                : currentLanguage === 'om'
                ? jump.om
                : jump.en;
            return (
              <button
                key={`${jump.year}-${jump.month}`}
                type="button"
                onClick={() => handleJumpTo(jump.year, jump.month)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  isCurrent
                    ? 'bg-burgundy text-white shadow-xs'
                    : 'bg-white border border-gray-200 text-charcoal/85 hover:border-gold hover:text-burgundy'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Calendar Card Container */}
        <div className="bg-white rounded-2xl border border-gray-100 border-t-4 border-t-gold shadow-md overflow-hidden mb-12">
          {/* Calendar Header with Navigation */}
          <div className="bg-gradient-to-r from-burgundy via-burgundy-dark to-charcoal text-white p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-gold">
                <CalendarIcon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="text-xs text-gold uppercase tracking-wider font-semibold block">
                  {t('calendar.liturgicalMonth') || 'Liturgical Month'}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
                  {monthName}
                </h2>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSetToday}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
                title={t('calendar.today') || 'Go to Today'}
              >
                {t('calendar.today') || 'Today'}
              </button>
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Previous Month"
                className="p-2 rounded-lg bg-white/10 hover:bg-gold hover:text-charcoal transition-all focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Next Month"
                className="p-2 rounded-lg bg-white/10 hover:bg-gold hover:text-charcoal transition-all focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Desktop Visual Calendar Grid */}
          <div className="hidden md:block p-6">
            <div className="grid grid-cols-7 gap-2 mb-2">
              {weekdays.map((dayName, idx) => (
                <div
                  key={dayName}
                  className={`text-center py-2 text-xs font-bold uppercase tracking-wider ${
                    idx === 0 || idx === 6 ? 'text-burgundy' : 'text-charcoal/70'
                  }`}
                >
                  {dayName}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {calendarCells.map((cell) => {
                if (!cell.isCurrentMonth) {
                  return (
                    <div
                      key={cell.key}
                      className="min-h-[90px] p-2 rounded-xl bg-gray-50/50 text-gray-300 border border-transparent select-none"
                    >
                      <span className="text-sm font-medium">{cell.day}</span>
                    </div>
                  );
                }

                const hasEvents = cell.events && cell.events.length > 0;
                const firstEventTitle = hasEvents
                  ? getLocalizedField(cell.events[0], 'title', currentLanguage)
                  : '';

                return (
                  <button
                    key={cell.key}
                    type="button"
                    onClick={() => {
                      setSelectedDay(cell.isSelected ? null : cell.day);
                    }}
                    className={`min-h-[90px] p-2.5 rounded-xl text-left transition-all duration-200 border flex flex-col justify-between group relative ${
                      cell.isSelected
                        ? 'border-gold bg-gold/10 ring-2 ring-gold/40 shadow-sm'
                        : cell.isToday
                        ? 'border-burgundy bg-burgundy/5'
                        : hasEvents
                        ? 'border-gray-200 hover:border-gold hover:shadow-sm bg-white'
                        : 'border-gray-100 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`text-sm font-semibold rounded-full w-6 h-6 flex items-center justify-center ${
                          cell.isToday
                            ? 'bg-burgundy text-white font-bold'
                            : cell.isSelected
                            ? 'bg-gold text-charcoal font-bold'
                            : 'text-charcoal group-hover:text-burgundy'
                        }`}
                      >
                        {cell.day}
                      </span>
                      {hasEvents && (
                        <span className="text-[10px] font-bold text-burgundy opacity-85">
                          {cell.events.length}
                        </span>
                      )}
                    </div>

                    {hasEvents && (
                      <div className="mt-2 space-y-1 w-full overflow-hidden">
                        <div className="hidden lg:block text-[11px] font-medium text-charcoal/90 truncate leading-tight">
                          {firstEventTitle}
                        </div>

                        <div className="flex items-center gap-1.5 pt-0.5">
                          {cell.events.slice(0, 3).map((e) => (
                            <span
                              key={e.id}
                              className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                EVENT_COLORS[e.type] || 'bg-charcoal'
                              }`}
                              title={getLocalizedField(e, 'title', currentLanguage)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Calendar: Touch-Friendly Mini Grid + Synchronized List View */}
          <div className="md:hidden p-3.5 sm:p-4 space-y-4">
            {/* Compact 7-column touch calendar */}
            <div>
              <div className="grid grid-cols-7 gap-1 mb-1.5">
                {weekdays.map((dayName, idx) => (
                  <div
                    key={dayName}
                    className={`text-center py-1 text-[10px] font-bold uppercase ${
                      idx === 0 || idx === 6 ? 'text-burgundy' : 'text-charcoal/70'
                    }`}
                  >
                    {dayName}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {calendarCells.map((cell) => {
                  if (!cell.isCurrentMonth) {
                    return (
                      <div
                        key={`m-${cell.key}`}
                        className="min-h-[42px] rounded-lg flex items-center justify-center text-xs text-gray-300 select-none"
                      >
                        {cell.day}
                      </div>
                    );
                  }
                  const hasEvents = cell.events && cell.events.length > 0;
                  return (
                    <button
                      key={`m-${cell.key}`}
                      type="button"
                      onClick={() => setSelectedDay(cell.isSelected ? null : cell.day)}
                      aria-pressed={cell.isSelected}
                      className={`min-h-[44px] rounded-lg flex flex-col items-center justify-center gap-1 border transition-colors ${
                        cell.isSelected
                          ? 'border-gold bg-gold/20 text-charcoal font-bold'
                          : cell.isToday
                          ? 'border-burgundy bg-burgundy/10 text-burgundy font-bold'
                          : hasEvents
                          ? 'border-gray-200 bg-ivory/60 text-charcoal font-semibold'
                          : 'border-transparent text-charcoal/80'
                      }`}
                    >
                      <span className="text-xs leading-none">{cell.day}</span>
                      <span className="flex items-center gap-0.5 h-1.5">
                        {hasEvents &&
                          cell.events.slice(0, 3).map((e) => (
                            <span
                              key={e.id}
                              className={`w-1.5 h-1.5 rounded-full ${
                                EVENT_COLORS[e.type] || 'bg-charcoal'
                              }`}
                            />
                          ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-xs text-charcoal/75 pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
              <span>
                {selectedDay !== null
                  ? `${t('calendar.showingFor') || 'Showing commemorations for'} ${selectedDay} ${monthName}`
                  : `${t('calendar.recordedForMonth') || 'Events & feasts for'} ${monthName}:`}
              </span>
              {selectedDay !== null && (
                <button
                  type="button"
                  onClick={() => setSelectedDay(null)}
                  className="text-burgundy underline font-semibold py-1"
                >
                  {t('calendar.clearFilter') || 'Clear day filter'}
                </button>
              )}
            </div>

            {displayedEvents.length === 0 ? (
              <div className="p-6 text-center text-charcoal/65 bg-gray-50 rounded-xl text-sm">
                {t('calendar.noEvents') || 'No events recorded for this selection.'}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                {displayedEvents.map((evt) => (
                  <div
                    key={evt.id}
                    className="p-3 bg-white border border-gray-100 rounded-xl flex items-center justify-between gap-3 shadow-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                          EVENT_COLORS[evt.type] || 'bg-charcoal'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-charcoal leading-snug truncate">
                          {getLocalizedField(evt, 'title', currentLanguage)}
                        </p>
                        <p className="text-xs text-charcoal/65">
                          {evt.date} {evt.endDate ? `→ ${evt.endDate}` : ''}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-charcoal/80 flex-shrink-0">
                      {getTypeLabel(evt.type)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Event Type Legend Bar */}
          <div className="bg-gray-50/80 border-t border-gray-100 p-4 sm:p-5 flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs">
            <span className="font-semibold text-charcoal/80 uppercase tracking-wider">
              {t('calendar.legendLabel') || 'Liturgical Legend:'}
            </span>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {legendItems.map((item) => (
                <div key={item.type} className="flex items-center gap-2">
                  <span
                    className={`w-3 h-3 rounded-full shadow-xs ${item.dotColor}`}
                    aria-hidden="true"
                  />
                  <span className="text-charcoal/85 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Day Status Bar */}
        {selectedDay !== null && (
          <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-gold/15 border border-gold/40 rounded-xl p-4 text-sm">
            <div className="flex items-center gap-2 text-charcoal">
              <Clock className="w-4 h-4 text-gold-dark flex-shrink-0" aria-hidden="true" />
              <span>
                {t('calendar.showingFor') || 'Showing commemorations for'}{' '}
                <strong className="font-heading">
                  {selectedDay} {monthName}
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedDay(null)}
              className="w-full sm:w-auto text-center text-xs font-semibold px-4 py-2 bg-burgundy text-white rounded-full hover:bg-burgundy-light transition-colors"
            >
              {`${t('calendar.showAllInMonth') || 'Show All in'} ${monthName}`}
            </button>
          </div>
        )}

        {/* Events List Below Calendar */}
        <section aria-labelledby="month-events-heading" className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <h3
              id="month-events-heading"
              className="font-heading text-2xl font-bold text-charcoal flex items-center gap-2"
            >
              <span>{t('calendar.upcomingEvents') || 'Commemorations & Events'}</span>
              <span className="text-xs bg-gold/20 text-gold-dark font-sans px-2.5 py-0.5 rounded-full font-semibold">
                {displayedEvents.length}
              </span>
            </h3>

            {selectedDay === null && (
              <span className="text-xs text-charcoal/65 hidden sm:inline">
                {t('calendar.clickDayHint') || 'Click any calendar day to inspect specific dates'}
              </span>
            )}
          </div>

          {displayedEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {displayedEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-dashed border-gray-300 p-10 text-center">
              <Layers className="w-10 h-10 text-charcoal/30 mx-auto mb-3" aria-hidden="true" />
              <h4 className="font-heading text-lg font-bold text-charcoal mb-1">
                {t('calendar.noEvents') || 'No Events Recorded'}
              </h4>
              <p className="text-sm text-charcoal/70 max-w-md mx-auto">
                {t('calendar.noEventsMonthDesc') ||
                  'No liturgical events or feast days recorded for this month. Please check other months or contact the church office.'}
              </p>
            </div>
          )}
        </section>

        {/* Important Liturgical Notice */}
        <section aria-labelledby="calendar-notice-title" className="mt-12 md:mt-16">
          <NoticeBanner
            title={t('calendar.noticeTitle') || 'Liturgical Calendar Notice'}
            message={
              t('calendar.calendarNotice') ||
              'The Ethiopian Orthodox Church calendar follows the Ge\'ez calendar system. Movable feast dates vary each liturgical year.'
            }
          />
        </section>
      </div>
    </div>
  );
}

