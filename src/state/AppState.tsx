import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { strings, type Language, type Strings } from '../i18n/strings';
import type { CommunityComment, CommunityPost, Listing, Person } from '../data/types';
import { communitySeed, people } from '../data/mock';
import { colors } from '../theme/tokens';

export interface UserProfile {
  name: string;
  phone: string;
  city: string;
  country: string;
  bio: string;
  initial: string;
  verified: boolean;
}

interface CommunityState {
  communityPosts: CommunityPost[];
  addCommunityPost: (p: CommunityPost) => void;
  updateCommunityPost: (id: string, patch: Partial<CommunityPost>) => void;
  deleteCommunityPost: (id: string) => void;
  hideCommunityPost: (id: string) => void;
  blockCommunityUser: (personId: string) => void;
  likedPostIds: string[];
  toggleLikePost: (id: string) => void;
  likedCommentIds: string[];
  toggleLikeComment: (id: string) => void;
  /** Adds a comment/answer; replyToId nests it under an existing comment. Returns the new id. */
  addComment: (postId: string, text: string, replyToId?: string) => string;
  deleteComment: (postId: string, commentId: string) => void;
  markBestAnswer: (postId: string, commentId: string) => void;
  /** A demo member responds shortly after the user publishes, so the prototype feels alive. */
  simulateCommunityReply: (postId: string) => void;
  /** The signed-in user, as a Person (for authoring posts & comments). */
  mePerson: Person;
}

interface AppState extends CommunityState {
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

// ---------------------------------------------------------------------------
// Community persistence (web only): demo-created content survives a reload.
// ---------------------------------------------------------------------------

const COMMUNITY_KEY = 'tounsya.community.v1';

interface StoredCommunity {
  posts: CommunityPost[];
  likedPostIds: string[];
  likedCommentIds: string[];
  hiddenPostIds: string[];
  blockedUserIds: string[];
}

function loadCommunity(): StoredCommunity | null {
  if (Platform.OS !== 'web' || typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(COMMUNITY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredCommunity;
    if (!Array.isArray(parsed.posts)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveCommunity(data: StoredCommunity) {
  if (Platform.OS !== 'web' || typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(COMMUNITY_KEY, JSON.stringify(data));
  } catch {
    // Storage may be full or blocked — the prototype simply falls back to memory.
  }
}

// Recursive helpers over the comment tree ------------------------------------

function mapComments(list: CommunityComment[], fn: (c: CommunityComment) => CommunityComment): CommunityComment[] {
  return list.map((c) => fn({ ...c, replies: mapComments(c.replies, fn) }));
}

function removeComment(list: CommunityComment[], id: string): CommunityComment[] {
  return list.filter((c) => c.id !== id).map((c) => ({ ...c, replies: removeComment(c.replies, id) }));
}

function appendReply(list: CommunityComment[], parentId: string, reply: CommunityComment): CommunityComment[] {
  return list.map((c) =>
    c.id === parentId
      ? { ...c, replies: [...c.replies, reply] }
      : { ...c, replies: appendReply(c.replies, parentId, reply) },
  );
}

export function countComments(list: CommunityComment[]): number {
  return list.reduce((sum, c) => sum + 1 + countComments(c.replies), 0);
}

const demoReplies: Record<CommunityPost['type'], { person: Person; text: string }> = {
  moment: { person: people.nour, text: 'This is lovely — thanks for sharing it with us!' },
  question: {
    person: people.sarah,
    text: 'I went through exactly this last year — I’ll send you the contact that helped me. Very reliable and fair prices.',
  },
  info: { person: people.karim, text: 'Really useful, thank you. Sharing it with the Berlin group right now.' },
  recommendation: { person: people.fatma, text: 'Adding this to my list — merci for the tip!' },
  general: { person: people.rim, text: 'Great post — this is exactly what this space is for.' },
};

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const stored = useRef<StoredCommunity | null | undefined>(undefined);
  if (stored.current === undefined) stored.current = loadCommunity();

  const [language, setLanguage] = useState<Language>('en');
  const [isAuthed, setIsAuthed] = useState(false);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [savedIds, setSavedIds] = useState<string[]>(['l1', 'e1', 'p1']);
  const [participating, setParticipating] = useState<string[]>([]);
  const [matchingEnabled, setMatchingEnabled] = useState(false);
  const [likedProfiles, setLikedProfiles] = useState<string[]>([]);
  const [verification, setVerification] = useState<'none' | 'pending' | 'verified'>('verified');
  const [anonymousMode, setAnonymousMode] = useState(false);
  const [myPosts, setMyPosts] = useState<Listing[]>([]);

  // Community ---------------------------------------------------------------
  const [posts, setPosts] = useState<CommunityPost[]>(stored.current?.posts ?? communitySeed);
  const [likedPostIds, setLikedPostIds] = useState<string[]>(stored.current?.likedPostIds ?? []);
  const [likedCommentIds, setLikedCommentIds] = useState<string[]>(stored.current?.likedCommentIds ?? []);
  const [hiddenPostIds, setHiddenPostIds] = useState<string[]>(stored.current?.hiddenPostIds ?? []);
  const [blockedUserIds, setBlockedUserIds] = useState<string[]>(stored.current?.blockedUserIds ?? []);

  useEffect(() => {
    saveCommunity({ posts, likedPostIds, likedCommentIds, hiddenPostIds, blockedUserIds });
  }, [posts, likedPostIds, likedCommentIds, hiddenPostIds, blockedUserIds]);

  const communityPosts = useMemo(
    () => posts.filter((p) => !hiddenPostIds.includes(p.id) && !blockedUserIds.includes(p.person.id)),
    [posts, hiddenPostIds, blockedUserIds],
  );

  const mePerson = useMemo<Person>(
    () => ({
      id: 'me',
      name: user.name,
      initial: user.initial,
      color: colors.navy,
      verified: user.verified,
      city: user.city,
      memberSince: '2026',
    }),
    [user],
  );

  const addCommunityPost = useCallback((p: CommunityPost) => setPosts((all) => [p, ...all]), []);

  const updateCommunityPost = useCallback((id: string, patch: Partial<CommunityPost>) => {
    setPosts((all) => all.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);

  const deleteCommunityPost = useCallback((id: string) => {
    setPosts((all) => all.filter((p) => p.id !== id));
  }, []);

  const hideCommunityPost = useCallback((id: string) => {
    setHiddenPostIds((s) => (s.includes(id) ? s : [...s, id]));
  }, []);

  const blockCommunityUser = useCallback((personId: string) => {
    setBlockedUserIds((s) => (s.includes(personId) ? s : [...s, personId]));
  }, []);

  const toggleLikePost = useCallback((id: string) => {
    setLikedPostIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }, []);

  const toggleLikeComment = useCallback((id: string) => {
    setLikedCommentIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }, []);

  const addComment = useCallback(
    (postId: string, text: string, replyToId?: string) => {
      const id = `c${Date.now()}${Math.floor(Math.random() * 1000)}`;
      const comment: CommunityComment = {
        id,
        person: mePerson,
        text,
        timeAgo: 'Just now',
        likes: 0,
        mine: true,
        replies: [],
      };
      setPosts((all) =>
        all.map((p) => {
          if (p.id !== postId) return p;
          return replyToId
            ? { ...p, comments: appendReply(p.comments, replyToId, comment) }
            : { ...p, comments: [...p.comments, comment] };
        }),
      );
      return id;
    },
    [mePerson],
  );

  const deleteComment = useCallback((postId: string, commentId: string) => {
    setPosts((all) =>
      all.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: removeComment(p.comments, commentId),
              bestAnswerId: p.bestAnswerId === commentId ? undefined : p.bestAnswerId,
            }
          : p,
      ),
    );
  }, []);

  const markBestAnswer = useCallback((postId: string, commentId: string) => {
    setPosts((all) =>
      all.map((p) =>
        p.id === postId ? { ...p, bestAnswerId: p.bestAnswerId === commentId ? undefined : commentId } : p,
      ),
    );
  }, []);

  const simulateCommunityReply = useCallback((postId: string) => {
    setTimeout(() => {
      setPosts((all) =>
        all.map((p) => {
          if (p.id !== postId) return p;
          const demo = demoReplies[p.type];
          const reply: CommunityComment = {
            id: `demo${Date.now()}`,
            person: demo.person,
            text: demo.text,
            timeAgo: 'Just now',
            likes: 0,
            replies: [],
          };
          return { ...p, comments: [...p.comments, reply] };
        }),
      );
    }, 2600);
  }, []);

  // -------------------------------------------------------------------------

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
      communityPosts, addCommunityPost, updateCommunityPost, deleteCommunityPost,
      hideCommunityPost, blockCommunityUser,
      likedPostIds, toggleLikePost, likedCommentIds, toggleLikeComment,
      addComment, deleteComment, markBestAnswer, simulateCommunityReply, mePerson,
    }),
    [language, isAuthed, user, savedIds, participating, matchingEnabled, likedProfiles,
      verification, anonymousMode, myPosts, signIn, completeProfile, signOut, toggleSaved,
      isSaved, toggleParticipating, likeProfile, addPost, removePost,
      communityPosts, addCommunityPost, updateCommunityPost, deleteCommunityPost,
      hideCommunityPost, blockCommunityUser, likedPostIds, toggleLikePost, likedCommentIds,
      toggleLikeComment, addComment, deleteComment, markBestAnswer, simulateCommunityReply, mePerson],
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
