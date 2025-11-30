
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { AppView, AppContextType, User } from './types';
import { OnboardingScreen, LoginScreen, RegisterScreen, HomeScreen, BrowseScreen, ScheduleScreen, DownloadsScreen, ProfileScreen, SeriesDetailScreen, PlayerScreen, SettingDetailScreen, SeriesRankingScreen, PremiumScreen, PopularityRankingScreen } from './screens';
import { BottomNav } from './components';
import { auth } from './firebase';
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, User as FirebaseUser } from 'firebase/auth';

export const AppContext = React.createContext<AppContextType | null>(null);

const App: React.FC = () => {
    const [view, setView] = useState<AppView>({ name: 'onboarding' });
    const [followedShows, setFollowedShows] = useState<number[]>([]);
    const [user, setUser] = useState<User | null>(null);
    const [authLoading, setAuthLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
            if (firebaseUser) {
                setUser({
                    uid: firebaseUser.uid,
                    username: firebaseUser.displayName,
                    email: firebaseUser.email,
                    isPremium: false, // Mock premium status
                    photoURL: firebaseUser.photoURL,
                });
            } else {
                setUser(null);
            }
            setAuthLoading(false);
        });

        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const isAuthView = ['onboarding', 'login', 'register'].includes(view.name);
        if (!authLoading && user && isAuthView) {
            setView({ name: 'home' });
        }
    }, [user, view, authLoading, setView]);

    const mapAuthCodeToMessage = (code: string): string => {
        switch (code) {
            case 'auth/invalid-email':
                return 'Please enter a valid email address.';
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                return 'Invalid email or password.';
            case 'auth/email-already-in-use':
                return 'An account with this email already exists.';
            case 'auth/weak-password':
                return 'Password should be at least 6 characters long.';
            default:
                return 'An unexpected error occurred. Please try again.';
        }
    };

    const login = useCallback(async (email: string, pass: string): Promise<string | null> => {
        try {
            await signInWithEmailAndPassword(auth, email, pass);
            setView({ name: 'home' });
            return null;
        } catch (error: any) {
            return mapAuthCodeToMessage(error.code);
        }
    }, []);
    
    const register = useCallback(async (username: string, email: string, pass: string): Promise<string | null> => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
            await updateProfile(userCredential.user, { displayName: username });
            setUser({
                uid: userCredential.user.uid,
                username: userCredential.user.displayName,
                email: userCredential.user.email,
                isPremium: false, // Mock premium status
                photoURL: userCredential.user.photoURL,
            });
            setView({ name: 'home' });
            return null;
        } catch (error: any) {
            return mapAuthCodeToMessage(error.code);
        }
    }, []);
    
    const logout = useCallback(async () => {
        await signOut(auth);
        setFollowedShows([]);
        setView({ name: 'login' });
    }, []);

    const toggleFollow = useCallback((showId: number) => {
        setFollowedShows(prev =>
            prev.includes(showId)
                ? prev.filter(id => id !== showId)
                : [...prev, showId]
        );
    }, []);

    const contextValue = useMemo(() => ({
        view,
        setView,
        followedShows,
        toggleFollow,
        user,
        login,
        logout,
        register
    }), [view, followedShows, toggleFollow, user, login, logout, register]);
    
    if (authLoading) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-900">
                <div className="text-white text-xl animate-pulse">Loading App...</div>
            </div>
        );
    }

    const renderView = () => {
        switch (view.name) {
            case 'onboarding':
                return <OnboardingScreen />;
            case 'login':
                return <LoginScreen />;
            case 'register':
                return <RegisterScreen />;
            case 'home':
                return <HomeScreen />;
            case 'browse':
                return <BrowseScreen />;
            case 'schedule':
                return <ScheduleScreen />;
            case 'downloads':
                return <DownloadsScreen />;
            case 'profile':
                return <ProfileScreen />;
            case 'settingDetail':
                return <SettingDetailScreen settingName={view.settingName} />;
            case 'seriesDetail':
                return <SeriesDetailScreen seriesId={view.seriesId} />;
            case 'player':
                return <PlayerScreen seriesId={view.seriesId} episodeId={view.episodeId} />;
            case 'seriesRanking':
                return <SeriesRankingScreen />;
            case 'premium':
                return <PremiumScreen />;
            case 'popularityRanking':
                return <PopularityRankingScreen />;
            default:
                return <HomeScreen />;
        }
    };
    
    const showBottomNav = !['onboarding', 'player', 'login', 'register', 'settingDetail', 'seriesRanking', 'premium', 'popularityRanking'].includes(view.name);

    return (
        <AppContext.Provider value={contextValue}>
            <div className="bg-slate-900 text-white min-h-screen font-sans antialiased">
                <main className={showBottomNav ? 'pb-16' : ''}>
                    {renderView()}
                </main>
                {showBottomNav && <BottomNav activeTab={view.name} onTabClick={setView} />}
            </div>
        </AppContext.Provider>
    );
};

export default App;