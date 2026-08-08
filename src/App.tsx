import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import { AppLayout } from './app/AppLayout'
import { AuthPage } from './pages/AuthPage'
import { ChatsPage } from './pages/ChatsPage'
import { ConversationPage } from './pages/ConversationPage'
import { FeedPage } from './pages/FeedPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { ProfilePage } from './pages/ProfilePage'
import { NewPostPage } from './pages/NewPostPage'
import { PostPage } from './pages/PostPage'

const MapPage = lazy(() =>
  import('./pages/MapPage').then((module) => ({ default: module.MapPage }))
)

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<FeedPage />} />
        <Route
          path="map"
          element={
            <Suspense
              fallback={<div className="min-h-[60vh] animate-pulse rounded-3xl bg-[#e9ede6]" />}
            >
              <MapPage />
            </Suspense>
          }
        />
        <Route path="chats" element={<ChatsPage />} />
        <Route path="chats/:conversationId" element={<ConversationPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="posts/new" element={<NewPostPage />} />
        <Route path="posts/:postId" element={<PostPage />} />
      </Route>
      <Route path="auth" element={<AuthPage />} />
      <Route path="onboarding" element={<OnboardingPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
