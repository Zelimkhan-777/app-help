import { Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "./app/AppLayout";
import { AuthPage } from "./pages/AuthPage";
import { ChatsPage } from "./pages/ChatsPage";
import { FeedPage } from "./pages/FeedPage";
import { MapPage } from "./pages/MapPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { ProfilePage } from "./pages/ProfilePage";
import { NewPostPage } from "./pages/NewPostPage";
import { PostPage } from "./pages/PostPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<FeedPage />} />
        <Route path="map" element={<MapPage />} />
        <Route path="chats" element={<ChatsPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="posts/new" element={<NewPostPage />} />
        <Route path="posts/:postId" element={<PostPage />} />
      </Route>
      <Route path="auth" element={<AuthPage />} />
      <Route path="onboarding" element={<OnboardingPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
