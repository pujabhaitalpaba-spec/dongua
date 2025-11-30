
import React, { useState, useEffect, useContext, useMemo } from 'react';
import { AppContext } from './App';
import { AppContextType, Show, Episode, User } from './types';
import { shows, genres, schedule, featuredShows, continueWatching } from './data';
import { 
    Carousel, PosterCard, PillButton, Chip, SkeletonLoader, RankedPosterCard,
    PlayIcon, BookmarkIcon, DownloadIcon, ShareIcon, ChevronDownIcon, 
    BookmarkBorderIcon, StarIcon, ArrowBackIcon, SearchIcon, PauseIcon,
    ProfileIcon, CameraIcon, PencilIcon
} from './components';

// --- LOGIN SCREEN ---
export const LoginScreen: React.FC = () => {
    const { setView, login } = useContext(AppContext) as AppContextType;
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setError('');
        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }
        setLoading(true);
        const errorMessage = await login(email, password);
        if (errorMessage) {
            setError(errorMessage);
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col h-screen bg-slate-900 text-white p-6 justify-center items-center">
            <div className="w-full max-w-sm">
                <img src="https://storage.googleapis.com/aistudio-hosting/project-assets/donghua-anime-banner.png" alt="Donghua Anime Logo" className="mx-auto h-12 w-auto mb-8" />
                <h1 className="text-4xl font-bold text-center mb-2">Welcome Back</h1>
                <p className="text-slate-400 text-center mb-8">Sign in to continue</p>

                {error && <p className="bg-red-500/20 text-red-400 text-sm p-3 rounded-lg mb-4 text-center">{error}</p>}
                
                <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                     <PillButton type="submit" variant="primary" disabled={loading}>
                        <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                    </PillButton>
                </form>
                
                <div className="text-center mt-6">
                    <button onClick={() => setView({ name: 'register' })} className="text-sm text-violet-400 hover:text-violet-300">
                        Don't have an account? Sign Up
                    </button>
                </div>
                 <div className="text-center mt-4">
                    <button onClick={() => setView({ name: 'home' })} className="text-xs text-slate-500 hover:text-slate-300">
                        Continue as Guest
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- REGISTER SCREEN ---
export const RegisterScreen: React.FC = () => {
    const { setView, register } = useContext(AppContext) as AppContextType;
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        setError('');
        if (!username || !email || !password) {
            setError('All fields are required.');
            return;
        }
        setLoading(true);
        const errorMessage = await register(username, email, password);
        if (errorMessage) {
            setError(errorMessage);
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col h-screen bg-slate-900 text-white p-6 justify-center items-center">
            <div className="w-full max-w-sm">
                <img src="https://storage.googleapis.com/aistudio-hosting/project-assets/donghua-anime-banner.png" alt="Donghua Anime Logo" className="mx-auto h-12 w-auto mb-8" />
                <h1 className="text-4xl font-bold text-center mb-2">Create Account</h1>
                <p className="text-slate-400 text-center mb-8">Join the community</p>

                {error && <p className="bg-red-500/20 text-red-400 text-sm p-3 rounded-lg mb-4 text-center">{error}</p>}
                
                <form onSubmit={(e) => { e.preventDefault(); handleRegister(); }} className="space-y-4">
                     <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                    <PillButton type="submit" variant="primary" disabled={loading}>
                        <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                    </PillButton>
                </form>
                
                <div className="text-center mt-6">
                    <button onClick={() => setView({ name: 'login' })} className="text-sm text-violet-400 hover:text-violet-300">
                        Already have an account? Sign In
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- ONBOARDING SCREEN ---
export const OnboardingScreen: React.FC = () => {
    const { setView } = useContext(AppContext) as AppContextType;
    const [step, setStep] = useState(0);

    const steps = [
        {
            icon: "🎬",
            title: "Full HD & English Subs",
            description: "Enjoy your favorite donghua in stunning 1080p with high-quality English subtitles."
        },
        {
            icon: "✨",
            title: "Daily Updates",
            description: "Never miss an episode. New releases are added daily as soon as they air."
        },
        {
            icon: "🗓️",
            title: "Track Your Schedule",
            description: "Follow your favorite shows and get a personalized weekly release schedule."
        }
    ];

    const isLastStep = step === steps.length - 1;

    const handleNext = () => {
        if (!isLastStep) {
            setStep(step + 1);
        }
    };
    
    return (
        <div className="flex flex-col h-screen bg-slate-900 text-white p-6 justify-between">
            <div className="flex justify-center mt-8">
                 <img src="https://storage.googleapis.com/aistudio-hosting/project-assets/donghua-anime-banner.png" alt="Donghua Anime Logo" className="h-12 w-auto" />
            </div>
            <div className="text-center">
                <div className="text-6xl mb-6">{steps[step].icon}</div>
                <h1 className="text-3xl font-bold mb-3">{steps[step].title}</h1>
                <p className="text-slate-300 max-w-sm mx-auto">{steps[step].description}</p>
            </div>
            
            <div className="flex items-center justify-center space-x-2 mb-8">
                {steps.map((_, i) => (
                    <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === step ? 'bg-violet-500' : 'bg-slate-600'}`}></div>
                ))}
            </div>

            <div className="w-full">
                 {isLastStep ? (
                    <div className="space-y-3">
                         <PillButton onClick={() => setView({ name: 'login' })} variant="primary">
                            <span>Sign In</span>
                        </PillButton>
                        <PillButton onClick={() => setView({ name: 'home' })} variant="secondary">
                           <span>Continue as Guest</span>
                        </PillButton>
                    </div>
                ) : (
                     <PillButton onClick={handleNext} variant="primary">
                        <span>Next</span>
                    </PillButton>
                )}
                <div className="text-center mt-4">
                     <p className="text-xs text-slate-500 mt-4">
                        This app does not host content. All media is sourced from publicly available databases.
                     </p>
                </div>
            </div>
        </div>
    );
};

// --- HOME SCREEN ---
export const HomeScreen: React.FC = () => {
    const { setView } = useContext(AppContext) as AppContextType;
    const [currentHero, setCurrentHero] = useState(0);

    const topShows = useMemo(() => {
        return [...shows].sort((a, b) => b.rating - a.rating).slice(0, 10);
    }, []);

    useEffect(() => {
        if (featuredShows.length === 0) return;
        const timer = setInterval(() => {
            setCurrentHero(prev => (prev + 1) % featuredShows.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const heroShow = useMemo(() => shows.find(s => s.id === featuredShows[currentHero]), [currentHero]);

    if (shows.length === 0) return (
         <div className="flex flex-col items-center justify-center h-screen p-4 text-center">
            <h1 className="text-2xl font-bold text-white">Welcome to DonghuaGo!</h1>
            <p className="text-slate-400 mt-2">There are currently no shows to display. Please check back later for new content.</p>
        </div>
    );
    
    if (!heroShow) return null; // Return null or a loader if hero show is not yet available but shows exist.

    const newToday = useMemo(() => shows.filter(s => s.tags.includes('Updated today')), []);
    const trending = useMemo(() => [...shows].sort((a, b) => b.rating - a.rating).slice(0, 10), []);
    
    return (
        <div className="bg-slate-900">
            <div className="relative h-80 md:h-96 w-full">
                 <header className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/60 to-transparent z-20 p-4 flex justify-between items-center">
                    <button onClick={() => setView({name: 'profile'})} className="w-9 h-9 rounded-full bg-slate-800/50 flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                        <ProfileIcon className="w-5 h-5 text-white" />
                    </button>
                    <img src="https://storage.googleapis.com/aistudio-hosting/project-assets/donghua-anime-banner.png" alt="Donghua Anime" className="h-9 w-auto" />
                    <button onClick={() => setView({name: 'browse'})} className="w-9 h-9 rounded-full bg-slate-800/50 flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                        <SearchIcon className="w-5 h-5 text-white" />
                    </button>
                </header>
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
                
                <img src={heroShow.heroUrl} alt={heroShow.title} className="w-full h-full object-cover" />

                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 z-20">
                    <h1 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg">{heroShow.title}</h1>
                    <div className="flex items-center space-x-4 mt-2">
                         <span className="text-slate-300">{heroShow.year}</span>
                        <span className="text-slate-300">{heroShow.genres[0]}</span>
                        <div className="flex items-center space-x-1">
                            <StarIcon className="w-5 h-5 text-amber-400" />
                            <span className="text-white font-bold">{heroShow.rating}</span>
                        </div>
                    </div>
                    <div className="mt-4">
                        <PillButton onClick={() => setView({ name: 'player', seriesId: heroShow.id, episodeId: heroShow.episodes[0].id })}>
                            <PlayIcon className="w-5 h-5" />
                            <span>Watch S01E01</span>
                        </PillButton>
                    </div>
                </div>
            </div>

            <div className="p-4 md:p-6 -mt-16 md:-mt-24 relative z-10">
                {topShows.length > 0 && (
                     <div className="mb-8">
                        <div className="flex justify-between items-center px-4 mb-3">
                            <h2 className="text-xl font-bold text-white">Top 10 Series</h2>
                            <button onClick={() => setView({ name: 'seriesRanking' })} className="text-sm font-semibold text-violet-400 hover:text-violet-300">
                                View All
                            </button>
                        </div>
                        <div className="flex space-x-4 overflow-x-auto px-4 pb-4 no-scrollbar">
                            {topShows.map((show, index) => (
                                <RankedPosterCard key={show.id} show={show} rank={index + 1} onClick={() => setView({ name: 'seriesDetail', seriesId: show.id })} />
                            ))}
                        </div>
                    </div>
                )}
                
                {continueWatching.length > 0 && (
                    <Carousel title="Continue Watching">
                        {continueWatching.map(item => {
                            const show = shows.find(s => s.id === item.showId);
                            if (!show) return null;
                            const progress = (item.episodeNumber / item.totalEpisodes) * 100;
                            return (
                                <div key={show.id} onClick={() => setView({ name: 'seriesDetail', seriesId: show.id })} className="flex-shrink-0 w-64 cursor-pointer group">
                                    <div className="relative overflow-hidden rounded-lg shadow-lg">
                                        <img src={show.posterUrl} alt={show.title} className="w-full h-36 object-cover" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                                            <div>
                                                <h3 className="text-white font-bold truncate group-hover:text-violet-300">{show.title}</h3>
                                                <p className="text-slate-300 text-xs">S{Math.ceil(item.episodeNumber/52)} E{item.episodeNumber}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-full bg-slate-700 rounded-full h-1 mt-2">
                                        <div className="bg-violet-500 h-1 rounded-full" style={{ width: `${progress}%` }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </Carousel>
                )}
                
                {newToday.length > 0 && (
                    <Carousel title="New Today">
                        {newToday.map(show => (
                            <PosterCard key={show.id} show={show} onClick={() => setView({ name: 'seriesDetail', seriesId: show.id })} />
                        ))}
                    </Carousel>
                )}

                {trending.length > 0 && (
                    <Carousel title="Trending">
                        {trending.map(show => (
                            <PosterCard key={show.id} show={show} onClick={() => setView({ name: 'seriesDetail', seriesId: show.id })} />
                        ))}
                    </Carousel>
                )}
            </div>
        </div>
    );
};


// --- BROWSE SCREEN ---
export const BrowseScreen: React.FC = () => {
    const { setView } = useContext(AppContext) as AppContextType;
    const [searchTerm, setSearchTerm] = useState('');
    const [activeGenre, setActiveGenre] = useState<string>('All');
    
    const filteredShows = useMemo(() => {
        return shows.filter(show => 
            show.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (activeGenre === 'All' || show.genres.includes(activeGenre))
        );
    }, [searchTerm, activeGenre]);

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold text-white mb-4">Browse</h1>
            
            <div className="mb-6">
                <PillButton onClick={() => setView({ name: 'popularityRanking' })} variant="secondary">
                    <StarIcon className="w-5 h-5" />
                    <span>View Popularity Rankings</span>
                </PillButton>
            </div>
            
            <div className="relative mb-6">
                <input
                    type="text"
                    placeholder="Search for a series..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-full py-2 pl-10 pr-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>

            <div className="mb-6">
                <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
                    <Chip label="All" active={activeGenre === 'All'} onClick={() => setActiveGenre('All')} />
                    {genres.map(genre => (
                        <Chip key={genre} label={genre} active={activeGenre === genre} onClick={() => setActiveGenre(genre)} />
                    ))}
                </div>
            </div>

            {filteredShows.length > 0 ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                    {filteredShows.map(show => (
                         <div key={show.id} onClick={() => setView({ name: 'seriesDetail', seriesId: show.id })} className="cursor-pointer group">
                            <div className="relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-105">
                                <img src={show.posterUrl} alt={show.title} className="w-full h-44 md:h-60 object-cover" />
                                 {show.tags.length > 0 && (
                                    <div className="absolute top-2 left-2 bg-violet-600 text-white text-xs font-bold px-2 py-1 rounded">
                                        {show.tags[0]}
                                    </div>
                                )}
                            </div>
                            <h3 className="text-white text-sm mt-2 truncate group-hover:text-violet-300">{show.title}</h3>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-slate-400">No shows found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

// --- SCHEDULE SCREEN ---
export const ScheduleScreen: React.FC = () => {
    const { setView, followedShows } = useContext(AppContext) as AppContextType;
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const today = new Date().toLocaleString('en-US', { weekday: 'long' });
    const [activeDay, setActiveDay] = useState(today);
    const [showMySchedule, setShowMySchedule] = useState(false);

    const scheduleForDay = useMemo(() => {
        let daySchedule = schedule.filter(item => item.day === activeDay);
        if (showMySchedule) {
            daySchedule = daySchedule.filter(item => followedShows.includes(item.showId));
        }
        return daySchedule;
    }, [activeDay, showMySchedule, followedShows]);

    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-3xl font-bold text-white">Schedule</h1>
                <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-300">My Schedule</span>
                    <button onClick={() => setShowMySchedule(!showMySchedule)} className={`w-12 h-6 rounded-full p-1 transition-colors ${showMySchedule ? 'bg-violet-600' : 'bg-slate-700'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${showMySchedule ? 'translate-x-6' : ''}`}></div>
                    </button>
                </div>
            </div>

            <div className="flex space-x-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
                {days.map(day => (
                    <Chip key={day} label={day.substring(0, 3)} active={activeDay === day} onClick={() => setActiveDay(day)} />
                ))}
            </div>
            
            {scheduleForDay.length > 0 ? (
                <div className="space-y-4">
                    {scheduleForDay.map(item => {
                        const show = shows.find(s => s.id === item.showId);
                        const episode = show?.episodes.find(e => e.id === item.episodeId);
                        if (!show || !episode) return null;

                        return (
                            <div key={`${item.showId}-${item.episodeId}`} onClick={() => setView({name: 'seriesDetail', seriesId: show.id})} className="bg-slate-800 rounded-lg p-3 flex items-center space-x-4 cursor-pointer hover:bg-slate-700 transition-colors">
                                <img src={show.posterUrl} alt={show.title} className="w-16 h-24 object-cover rounded" />
                                <div className="flex-grow">
                                    <h3 className="font-bold text-white">{show.title}</h3>
                                    <p className="text-sm text-slate-300">Episode {episode.episodeNumber}</p>
                                    <p className="text-xs text-violet-400">{item.releaseTime}</p>
                                </div>
                                <div className="bg-violet-500 text-white text-xs font-bold px-2 py-1 rounded">
                                    New
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                 <div className="text-center py-16">
                    <p className="text-slate-400">{showMySchedule ? "No followed shows airing today." : "No new episodes scheduled for today."}</p>
                </div>
            )}
        </div>
    );
};

// --- DOWNLOADS SCREEN ---
export const DownloadsScreen: React.FC = () => {
    const { user, setView } = useContext(AppContext) as AppContextType;

    if (!user) {
        return (
             <div className="flex flex-col items-center justify-center h-full p-4 text-center" style={{minHeight: 'calc(100vh - 4rem)'}}>
                <ProfileIcon className="w-16 h-16 text-slate-600 mb-4" />
                <h1 className="text-2xl font-bold text-white">Login to See Downloads</h1>
                <p className="text-slate-400 mt-2 max-w-xs">Sign in to download episodes and watch them offline.</p>
                <div className="mt-6 w-full max-w-xs">
                     <PillButton onClick={() => setView({name: 'login'})} variant="primary">
                        Sign In / Register
                    </PillButton>
                </div>
            </div>
        )
    }
    
    if (!user.isPremium) {
         return (
             <div className="flex flex-col items-center justify-center h-full p-4 text-center" style={{minHeight: 'calc(100vh - 4rem)'}}>
                <DownloadIcon className="w-16 h-16 text-slate-600 mb-4" />
                <h1 className="text-2xl font-bold text-white">Downloads are a Premium feature</h1>
                <p className="text-slate-400 mt-2 max-w-xs">Upgrade your account to download episodes and watch them anywhere, anytime.</p>
                 <div className="mt-6 w-full max-w-xs">
                     <PillButton onClick={() => setView({name: 'premium'})} variant="primary">
                        Upgrade to Premium
                    </PillButton>
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col items-center justify-center h-full p-4 text-center" style={{minHeight: 'calc(100vh - 4rem)'}}>
            <DownloadIcon className="w-16 h-16 text-slate-600 mb-4" />
            <h1 className="text-2xl font-bold text-white">No Downloads Yet</h1>
            <p className="text-slate-400 mt-2 max-w-xs">Tap the download icon on an episode to watch it offline.</p>
        </div>
    );
};

// --- PROFILE SCREEN ---
export const ProfileScreen: React.FC = () => {
    const { user, logout, setView } = useContext(AppContext) as AppContextType;

    const SettingItem = ({ icon, text, hasArrow = true, onClick }: { icon: string, text: string, hasArrow?: boolean, onClick?: () => void }) => (
        <button onClick={onClick} className="flex items-center w-full text-left p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
            <span className="text-2xl mr-4">{icon}</span>
            <span className="flex-grow text-white">{text}</span>
            {hasArrow && <ChevronDownIcon className="w-6 h-6 text-slate-400 -rotate-90" />}
        </button>
    );

    const handlePhotoChange = () => {
        if (!user) {
            setView({ name: 'login' });
            return;
        }
        alert("Feature to change profile photo coming soon!");
    };

    const handleNameChange = () => {
        if (!user) {
            setView({ name: 'login' });
            return;
        }
        alert("Feature to change username coming soon!");
    };

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold text-white mb-6">Profile & Settings</h1>

            <div className="flex flex-col items-center mb-8">
                <div className="relative w-28 h-28 mb-4">
                    {user?.photoURL ? (
                        <img src={user.photoURL} alt="Profile" className="w-full h-full rounded-full object-cover" />
                    ) : (
                        <div className="w-full h-full rounded-full bg-slate-700 flex items-center justify-center">
                            <ProfileIcon className="w-16 h-16 text-slate-500" />
                        </div>
                    )}
                    <button onClick={handlePhotoChange} className="absolute bottom-0 right-0 bg-violet-600 w-8 h-8 rounded-full flex items-center justify-center border-2 border-slate-900 hover:bg-violet-500 transition-colors">
                        <CameraIcon className="w-5 h-5 text-white" />
                    </button>
                </div>
                <div className="flex items-center space-x-2">
                    <h2 className="text-2xl font-semibold text-white">{user ? user.username : 'Guest User'}</h2>
                    {user && (
                         <button onClick={handleNameChange} className="p-1 rounded-full hover:bg-slate-700">
                            <PencilIcon className="w-4 h-4 text-slate-400"/>
                        </button>
                    )}
                </div>
                {user && <p className="text-sm text-slate-400 mt-1">{user.email}</p>}
            </div>
            
            {!user ? (
                 <div className="bg-slate-800 text-center p-6 rounded-xl mb-8">
                    <h3 className="text-lg font-bold text-white mb-2">You are browsing as a guest.</h3>
                    <p className="text-slate-300 mb-4">Sign in to follow shows, track progress, and more.</p>
                    <PillButton onClick={() => setView({name: 'login'})} variant="primary">
                        Sign In / Register
                    </PillButton>
                </div>
            ) : (
                 <div className="bg-violet-800/50 border border-violet-600 text-center p-6 rounded-xl mb-8">
                    <h3 className="text-xl font-bold text-white mb-2">Upgrade to Premium</h3>
                    <p className="text-violet-200 mb-4">Enjoy an ad-free experience, early access, and more.</p>
                    <PillButton onClick={() => setView({ name: 'premium' })} variant="primary">
                        View Plans
                    </PillButton>
                </div>
            )}
            
            <div className="space-y-3">
                {user && <SettingItem icon="🚪" text="Logout" hasArrow={false} onClick={logout} />}
            </div>
            
            <div className="text-center text-xs text-slate-500 mt-8">
                <p>App Version 1.0.0 (Demo)</p>
                <p>Developer: AI Studio</p>
                <p>support@aistudio.dev</p>
            </div>
        </div>
    );
};

// --- SETTINGS DETAIL SCREEN ---
export const SettingDetailScreen: React.FC<{ settingName: string }> = ({ settingName }) => {
    const { setView } = useContext(AppContext) as AppContextType;

    return (
        <div className="p-4">
            <header className="flex items-center mb-6 h-12">
                <button onClick={() => setView({ name: 'profile' })} className="p-2 -ml-2 rounded-full hover:bg-slate-700 transition-colors">
                    <ArrowBackIcon className="w-6 h-6 text-white" />
                </button>
                <h1 className="text-2xl font-bold text-white ml-2">{settingName}</h1>
            </header>
            {/* The main content area for settings. This is currently empty. */}
        </div>
    );
};


// --- SERIES DETAIL SCREEN ---
export const SeriesDetailScreen: React.FC<{ seriesId: number }> = ({ seriesId }) => {
    const { setView, followedShows, toggleFollow, user } = useContext(AppContext) as AppContextType;
    const [showFullSynopsis, setShowFullSynopsis] = useState(false);
    
    const show = useMemo(() => shows.find(s => s.id === seriesId), [seriesId]);

    if (!show) {
        return <div className="p-4 text-center text-red-500">Series not found.</div>;
    }

    const handleDownloadClick = () => {
        if (!user) {
            setView({ name: 'login' });
        } else if (!user.isPremium) {
            setView({ name: 'premium' });
        } else {
            alert('Download feature coming soon!');
        }
    };

    const isFollowing = followedShows.includes(show.id);
    const seasons = useMemo(() => {
        return show.episodes.reduce((acc, ep) => {
            (acc[ep.season] = acc[ep.season] || []).push(ep);
            return acc;
        }, {} as Record<number, Episode[]>);
    }, [show.episodes]);

    return (
        <div>
            {/* Header */}
            <div className="relative h-72 md:h-80">
                <button onClick={() => setView({ name: 'home' })} className="absolute top-4 left-4 z-20 bg-black/50 p-2 rounded-full">
                    <ArrowBackIcon className="w-6 h-6 text-white" />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
                <img src={show.heroUrl} alt={show.title} className="w-full h-full object-cover" />
            </div>

            {/* Main Info */}
            <div className="p-4 -mt-24 relative z-20 flex space-x-4">
                <img src={show.posterUrl} alt={show.title} className="w-28 h-40 object-cover rounded-lg shadow-lg flex-shrink-0" />
                <div className="pt-24">
                    <h1 className="text-2xl font-bold text-white">{show.title}</h1>
                     <div className="flex items-center space-x-3 mt-1 text-slate-300 text-sm">
                        <span>{show.year}</span>
                        <span>{show.episodes.length} Episodes</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${show.status === 'Ongoing' ? 'bg-green-600/80' : 'bg-slate-600/80'}`}>{show.status}</span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="p-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <PillButton onClick={() => setView({ name: 'player', seriesId: show.id, episodeId: show.episodes[0].id })} variant="primary">
                    <PlayIcon className="w-5 h-5" />
                    <span>Play Latest</span>
                </PillButton>
                <PillButton onClick={() => toggleFollow(show.id)} variant="secondary">
                    {isFollowing ? <BookmarkIcon className="w-5 h-5" /> : <BookmarkBorderIcon className="w-5 h-5" />}
                    <span>{isFollowing ? 'Following' : 'Follow'}</span>
                </PillButton>
                <PillButton onClick={handleDownloadClick} variant="secondary">
                    <DownloadIcon className="w-5 h-5" />
                </PillButton>
                 <PillButton onClick={() => alert('Share feature coming soon!')} variant="secondary">
                    <ShareIcon className="w-5 h-5" />
                </PillButton>
            </div>

            {/* Synopsis */}
            <div className="p-4">
                <p className={`text-slate-300 transition-all duration-300 ${showFullSynopsis ? 'max-h-full' : 'max-h-12 overflow-hidden'}`}>
                    {show.synopsis}
                </p>
                <button onClick={() => setShowFullSynopsis(!showFullSynopsis)} className="text-violet-400 font-semibold text-sm mt-1">
                    {showFullSynopsis ? 'Read less' : 'Read more'}
                </button>
            </div>
            
            {/* Episode List */}
            <div className="p-4">
                <h2 className="text-xl font-bold text-white mb-3">Episodes</h2>
                {Object.keys(seasons).map(seasonNum => (
                    <div key={seasonNum}>
                        <h3 className="text-lg font-semibold text-slate-200 mt-2 mb-2">Season {seasonNum}</h3>
                        <div className="space-y-2">
                            {seasons[Number(seasonNum)].map(episode => (
                                <div key={episode.id} className="flex items-center bg-slate-800/70 p-2 rounded-lg">
                                    <div className="font-mono text-slate-400 text-lg w-8 text-center">{episode.episodeNumber}</div>
                                    <div className="flex-grow ml-3">
                                        <p className="text-white font-medium">{episode.title}</p>
                                        <p className="text-slate-400 text-xs">{episode.runtime} min</p>
                                    </div>
                                    <button onClick={handleDownloadClick} className="p-2 rounded-full hover:bg-slate-700">
                                        <DownloadIcon className="w-6 h-6 text-slate-300" />
                                    </button>
                                    <button onClick={() => setView({ name: 'player', seriesId: show.id, episodeId: episode.id})} className="p-2 rounded-full hover:bg-slate-700">
                                        <PlayIcon className="w-6 h-6 text-white" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- PLAYER SCREEN ---
export const PlayerScreen: React.FC<{ seriesId: number, episodeId: number }> = ({ seriesId, episodeId }) => {
    const { setView } = useContext(AppContext) as AppContextType;
    const [isPlaying, setIsPlaying] = useState(true);

    const show = useMemo(() => shows.find(s => s.id === seriesId), [seriesId]);
    const episode = useMemo(() => show?.episodes.find(e => e.id === episodeId), [episodeId, show]);

    if (!show || !episode) {
        return <div className="p-4 text-center text-red-500">Episode not found.</div>;
    }
    
    return (
        <div className="relative w-screen h-screen bg-black flex items-center justify-center">
             <div className="absolute inset-0 z-0">
                <img src={show.heroUrl} alt={show.title} className="w-full h-full object-cover opacity-30 blur-sm" />
             </div>

            <div className="absolute top-4 left-4 z-20">
                 <button onClick={() => setView({ name: 'seriesDetail', seriesId: show.id })} className="bg-black/50 p-2 rounded-full">
                    <ArrowBackIcon className="w-6 h-6 text-white" />
                </button>
            </div>

            <div className="text-center z-10">
                <h1 className="text-2xl font-bold text-white mb-2">{show.title}</h1>
                <h2 className="text-lg text-slate-300 mb-8">S{episode.season} E{episode.episodeNumber}: {episode.title}</h2>
                <div className="text-6xl text-white cursor-pointer" onClick={() => setIsPlaying(!isPlaying)}>
                    {isPlaying ? <PauseIcon className="w-24 h-24" /> : <PlayIcon className="w-24 h-24" />}
                </div>
                <p className="text-slate-400 mt-8">Player controls would appear here.</p>
                <p className="text-xs text-slate-500 mt-2">(This is a UI demo)</p>
            </div>
        </div>
    );
};

// --- SERIES RANKING SCREEN ---
export const SeriesRankingScreen: React.FC = () => {
    const { setView } = useContext(AppContext) as AppContextType;

    const rankedShows = useMemo(() => {
        return [...shows].sort((a, b) => b.rating - a.rating);
    }, []);

    return (
        <div className="p-4">
            <header className="flex items-center mb-6 h-12">
                <button onClick={() => setView({ name: 'home' })} className="p-2 -ml-2 rounded-full hover:bg-slate-700 transition-colors">
                    <ArrowBackIcon className="w-6 h-6 text-white" />
                </button>
                <h1 className="text-2xl font-bold text-white ml-2">Top Series Ranking</h1>
            </header>
            <div className="space-y-4">
                {rankedShows.map((show, index) => (
                    <div key={show.id} onClick={() => setView({ name: 'seriesDetail', seriesId: show.id })} className="bg-slate-800 rounded-lg p-3 flex items-start space-x-4 cursor-pointer hover:bg-slate-700 transition-colors">
                        <span className="text-3xl font-bold text-slate-600 w-8 text-center pt-1">{index + 1}</span>
                        <img src={show.posterUrl} alt={show.title} className="w-20 h-28 object-cover rounded flex-shrink-0" />
                        <div className="flex-grow pt-1">
                            <h3 className="font-bold text-white text-lg">{show.title}</h3>
                            <div className="flex items-center space-x-1 mt-1">
                                <StarIcon className="w-4 h-4 text-amber-400" />
                                <span className="text-white font-bold text-sm">{show.rating}</span>
                            </div>
                            <p className="text-sm text-slate-400 mt-1">{show.genres.join(', ')}</p>
                            <p className="text-xs text-slate-400 mt-1">{show.year} • {show.status}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- POPULARITY RANKING SCREEN ---
export const PopularityRankingScreen: React.FC = () => {
    const { setView } = useContext(AppContext) as AppContextType;
    const [activeTab, setActiveTab] = useState<'overall' | 'monthly' | 'weekly'>('overall');

    const rankedShows = useMemo(() => {
        const sortedShows = [...shows];
        if (activeTab === 'overall') {
            sortedShows.sort((a, b) => a.popularity - b.popularity);
        } else if (activeTab === 'monthly') {
            sortedShows.sort((a, b) => a.monthlyPopularity - b.monthlyPopularity);
        } else {
            sortedShows.sort((a, b) => a.weeklyPopularity - b.weeklyPopularity);
        }
        return sortedShows;
    }, [activeTab]);
    
    const getRank = (show: Show) => {
        if (activeTab === 'overall') return show.popularity;
        if (activeTab === 'monthly') return show.monthlyPopularity;
        return show.weeklyPopularity;
    };

    return (
        <div className="p-4">
            <header className="flex items-center mb-6 h-12">
                <button onClick={() => setView({ name: 'browse' })} className="p-2 -ml-2 rounded-full hover:bg-slate-700 transition-colors">
                    <ArrowBackIcon className="w-6 h-6 text-white" />
                </button>
                <h1 className="text-2xl font-bold text-white ml-2">Popularity Rankings</h1>
            </header>

            <div className="flex space-x-2 pb-3 mb-4 no-scrollbar border-b border-slate-800">
                <Chip label="Overall" active={activeTab === 'overall'} onClick={() => setActiveTab('overall')} />
                <Chip label="Monthly" active={activeTab === 'monthly'} onClick={() => setActiveTab('monthly')} />
                <Chip label="Weekly" active={activeTab === 'weekly'} onClick={() => setActiveTab('weekly')} />
            </div>

            <div className="space-y-4">
                {rankedShows.map((show) => (
                    <div key={show.id} onClick={() => setView({ name: 'seriesDetail', seriesId: show.id })} className="bg-slate-800 rounded-lg p-3 flex items-start space-x-4 cursor-pointer hover:bg-slate-700 transition-colors">
                        <span className="text-3xl font-bold text-slate-600 w-8 text-center pt-1">{getRank(show)}</span>
                        <img src={show.posterUrl} alt={show.title} className="w-20 h-28 object-cover rounded flex-shrink-0" />
                        <div className="flex-grow pt-1">
                            <h3 className="font-bold text-white text-lg">{show.title}</h3>
                            <div className="flex items-center space-x-1 mt-1">
                                <StarIcon className="w-4 h-4 text-amber-400" />
                                <span className="text-white font-bold text-sm">{show.rating}</span>
                            </div>
                            <p className="text-sm text-slate-400 mt-1">{show.genres.join(', ')}</p>
                            <p className="text-xs text-slate-400 mt-1">{show.year} • {show.status}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- PREMIUM SCREEN ---
export const PremiumScreen: React.FC = () => {
    const { setView } = useContext(AppContext) as AppContextType;

    const plans = [
        {
            icon: "🟥",
            name: "Basic Plan",
            price: "₹99",
            period: "/month",
            features: [
                "Ad-free streaming",
                "Access to all HD episodes",
                "Support our platform",
            ],
            variant: 'secondary' as 'primary' | 'secondary',
        },
        {
            icon: "🟨",
            name: "Pro Plan",
            price: "₹299",
            period: "/3 months",
            features: [
                "Everything in Basic",
                "Exclusive wallpapers & badges",
                "Early access to new episodes",
            ],
            variant: 'primary' as 'primary' | 'secondary',
        }
    ];

    return (
        <div className="p-4">
            <header className="flex items-center mb-6 h-12">
                <button onClick={() => setView({ name: 'profile' })} className="p-2 -ml-2 rounded-full hover:bg-slate-700 transition-colors">
                    <ArrowBackIcon className="w-6 h-6 text-white" />
                </button>
                <h1 className="text-2xl font-bold text-white ml-2">Upgrade to Premium</h1>
            </header>
            
            <div className="text-center mb-8">
                <p className="text-slate-300 max-w-md mx-auto">Choose a plan to unlock exclusive features and support the platform.</p>
            </div>

            <div className="space-y-6">
                {plans.map((plan, index) => (
                    <div key={index} className={`rounded-xl p-6 border-2 ${plan.variant === 'primary' ? 'border-violet-500 bg-violet-900/30' : 'border-slate-700 bg-slate-800'}`}>
                        {plan.variant === 'primary' && (
                             <div className="text-center mb-4">
                                <span className="bg-violet-500 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>
                            </div>
                        )}
                        <h2 className="text-2xl font-bold text-white text-center mb-2">{plan.icon} {plan.name}</h2>
                        <p className="text-center mb-6">
                            <span className="text-4xl font-black text-white">{plan.price}</span>
                            <span className="text-slate-400">{plan.period}</span>
                        </p>
                        
                        <ul className="space-y-3 mb-6">
                            {plan.features.map((feature, fIndex) => (
                                <li key={fIndex} className="flex items-center">
                                    <span className="text-green-400 mr-3">✓</span>
                                    <span className="text-slate-200">{feature}</span>
                                </li>
                            ))}
                        </ul>
                        
                        <PillButton onClick={() => alert(`Subscribing to ${plan.name}`)} variant={plan.variant}>
                            Choose Plan
                        </PillButton>
                    </div>
                ))}
            </div>
            
            <div className="text-center mt-8">
                <p className="text-xs text-slate-500">
                    Subscriptions are managed through your app store account and will auto-renew. You can cancel anytime.
                </p>
            </div>
        </div>
    );
};