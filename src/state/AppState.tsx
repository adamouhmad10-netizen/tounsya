import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { strings, type Language, type Strings } from '../i18n/strings';
import type { Listing } from '../data/types';

export interface UserProfile {
  name: string;
  phone: string;
  city: string;
  country: string;
  bio: string;
  initial: string;
  verified: boolean;
}

interface AppState {
  language: Language;
  setLanguage: (l: Language) => void;
  t: Strings;

  isAuthed: boolean;
  user: UserProfile;
  signIn: (phone: string) => void;
  completeProfile: (p: Partial<UserProfile>) => void;
  signOut: () => void;

  savedIds: string[];
  toggleSaved: (id: string) => void;
  isSaved: (id: string) => boolean;

  participating: string[];
  toggleParticipating: (id: string) => void;

  matchingEnabled: boolean;
  setMatchingEnabled: (v: boolean) => void;
  likedProfiles: string[];
  likeProfile: (id: string) => void;

  verification: 'none' | 'pending' | 'verified';
  setVerification: (v: 'none' | 'pending' | 'verified') => void;

  anonymousMode: boolean;
  setAnonymousMode: (v: boolean) => void;

  myPosts: Listing[];
  addPost: (l: Listing) => void;
  removePost: (id: string) => void;
}

const defaultUser: UserProfile = {
  name: 'Amine Ben Salah',
  phone: '+33 6 45 12 88 30',
  city: 'Paris',
  country: 'France',
  bio: 'Offering shared housing & occasional Paris–Tunis parcel trips. Happy to help newcomers settle in.',
  initial: 'A',
  verified: true,
};

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [isAuthed, setIsAuthed] = useState(false);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [savedIds, setSavedIds] = useState<string[]>(['l1', 'e1']);
  const [participating, setParticipating] = useState<string[]>([]);
  const [matchingEnabled, setMatchingEnabled] = useState(false);
  const [likedProfiles, setLikedProfiles] = useState<string[]>([]);
  const [verification, setVerification] = useState<'none' | 'pending' | 'verified'>('verified');
  const [anonymousMode, setAnonymousMode] = useState(false);
  const [myPosts, setMyPosts] = useState<Listing[]>([]);

  const signIn = useCallback((phone: string) => {
    setUser((u) => ({ ...u, phone }));
    setIsAuthed(true);
  }, []);

  const completeProfile = useCallback((p: Partial<UserProfile>) => {
    setUser((u) => {
      const next = { ...u, ...p };
      next.initial = (next.name.trim()[0] ?? 'T').toUpperCase();
      return next;
    });
  }, []);

  const signOut = useCallback(() => setIsAuthed(false), []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }, []);

  const toggleParticipating = useCallback((id: string) => {
    setParticipating((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }, []);

  const likeProfile = useCallback((id: string) => {
    setLikedProfiles((s) => (s.includes(id) ? s : [...s, id]));
  }, []);

  const addPost = useCallback((l: Listing) => setMyPosts((p) => [l, ...p]), []);
  const removePost = useCallback((id: string) => setMyPosts((p) => p.filter((x) => x.id !== id)), []);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const value = useMemo<AppState>(
    () => ({
      language, setLanguage, t: strings[language],
      isAuthed, user, signIn, completeProfile, signOut,
      savedIds, toggleSaved, isSaved,
      participating, toggleParticipating,
      matchingEnabled, setMatchingEnabled, likedProfiles, likeProfile,
      verification, setVerification,
      anonymousMode, setAnonymousMode,
      myPosts, addPost, removePost,
    }),
    [language, isAuthed, user, savedIds, participating, matchingEnabled, likedProfiles,
      verification, anonymousMode, myPosts, signIn, completeProfile, signOut, toggleSaved,
      isSaved, toggleParticipating, likeProfile, addPost, removePost],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppStateProvider');
  return v;
}

export function useT(): Strings {
  return useApp().t;
}
