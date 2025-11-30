
import React from 'react';
import { Show, Episode, ScheduleEntry } from './types';

// --- ICONS ---
// FIX: Export icon components
export const HomeIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>);
export const SearchIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>);
export const CalendarIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>);
export const DownloadIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>);
export const ProfileIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>);
export const PlayIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>);
export const PauseIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>);
export const BookmarkIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/></svg>);
export const BookmarkBorderIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z"/></svg>);
export const ShareIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 8.81C7.5 8.31 6.79 8 6 8c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.23-.09.46-.09.7 0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3z"/></svg>);
export const ChevronDownIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>);
export const StarIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>);
export const ArrowBackIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>);
export const CameraIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3.2"/><path d="M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>);
export const PencilIcon = ({ className }: { className?: string }) => (<svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>);


// --- COMPONENTS ---

export const BottomNav = ({ activeTab, onTabClick }: { activeTab: string; onTabClick: (tab: any) => void }) => {
  const navItems = [
    { name: 'home', icon: HomeIcon, label: 'Home' },
    { name: 'browse', icon: SearchIcon, label: 'Browse' },
    { name: 'schedule', icon: CalendarIcon, label: 'Schedule' },
    { name: 'downloads', icon: DownloadIcon, label: 'Downloads' },
    { name: 'profile', icon: ProfileIcon, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700 flex justify-around items-center z-50">
      {navItems.map((item) => (
        <button
          key={item.name}
          onClick={() => onTabClick({ name: item.name })}
          className={`flex flex-col items-center justify-center text-xs w-1/5 h-full transition-colors duration-200 ${
            activeTab === item.name ? 'text-violet-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <item.icon className="w-6 h-6 mb-1" />
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export const PosterCard = ({ show, onClick }: { show: Show; onClick: () => void }) => (
    <div onClick={onClick} className="flex-shrink-0 w-32 md:w-40 cursor-pointer group">
        <div className="relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-105">
            <img src={show.posterUrl} alt={show.title} className="w-full h-48 md:h-60 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            {show.tags.length > 0 && (
                <div className="absolute top-2 left-2 bg-violet-600 text-white text-xs font-bold px-2 py-1 rounded">
                    {show.tags[0]}
                </div>
            )}
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                <div className="flex items-center space-x-1">
                    <StarIcon className="w-4 h-4 text-amber-400" />
                    <span className="text-white text-sm font-bold">{show.rating}</span>
                </div>
            </div>
        </div>
        <h3 className="text-white text-sm mt-2 truncate group-hover:text-violet-300">{show.title}</h3>
        <p className="text-slate-400 text-xs">{show.genres[0]}</p>
    </div>
);

export const RankedPosterCard = ({ show, rank, onClick }: { show: Show; rank: number; onClick: () => void }) => (
    <div onClick={onClick} className="flex-shrink-0 w-40 md:w-48 cursor-pointer group">
        <div className="relative overflow-hidden rounded-lg">
            <span className="absolute -left-5 -bottom-8 text-9xl font-black text-slate-800/80 z-0 transition-transform duration-300 group-hover:scale-110" >
                {rank}
            </span>
            <div className="relative z-10 ml-auto w-32 md:w-40 transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-2">
                <img src={show.posterUrl} alt={show.title} className="w-full h-48 md:h-60 object-cover rounded-lg shadow-lg" />
                 <h3 className="text-white text-sm mt-2 truncate group-hover:text-violet-300 font-bold">{show.title}</h3>
                 <div className="flex items-center space-x-1">
                    <StarIcon className="w-4 h-4 text-amber-400" />
                    <span className="text-slate-200 text-xs font-semibold">{show.rating}</span>
                </div>
            </div>
        </div>
    </div>
);


export const Carousel = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-8">
    <h2 className="text-xl font-bold text-white px-4 mb-3">{title}</h2>
    <div className="flex space-x-4 overflow-x-auto px-4 pb-4 no-scrollbar">
      {children}
    </div>
  </div>
);

export const PillButton = ({ children, onClick, variant = 'primary', type = 'button', disabled = false }: { children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary'; type?: 'button' | 'submit' | 'reset'; disabled?: boolean }) => {
  const baseClasses = 'w-full px-6 py-2 rounded-full font-semibold transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-wait';
  const variantClasses = variant === 'primary' 
    ? 'bg-violet-600 text-white hover:bg-violet-500' 
    : 'bg-slate-700 text-slate-200 hover:bg-slate-600';
  
  return (
    <button type={type} onClick={onClick} className={`${baseClasses} ${variantClasses}`} disabled={disabled}>
      {children}
    </button>
  );
};

export const Chip = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 ${
      active
        ? 'bg-violet-600 text-white'
        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
    }`}
  >
    {label}
  </button>
);

export const SkeletonLoader = ({ className }: { className?: string }) => (
  <div className={`bg-slate-700 animate-pulse rounded ${className}`} />
);