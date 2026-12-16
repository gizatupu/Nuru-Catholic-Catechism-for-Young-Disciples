import { HashRouter, Route, Routes } from 'react-router-dom';
import { StoreProvider, useStore } from './lib/store';
import Layout from './components/Layout';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import Learn from './pages/Learn';
import LevelPage from './pages/LevelPage';
import LessonPage from './pages/LessonPage';
import CalendarPage from './pages/CalendarPage';
import Community from './pages/Community';
import Prayers from './pages/Prayers';
import Me from './pages/Me';
import Stories from './pages/Stories';
import Story from './pages/Story';

function Shell() {
  const { onboarded } = useStore();

  if (!onboarded) return <Onboarding />;

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:levelId" element={<LevelPage />} />
        <Route path="/lesson/:lessonId" element={<LessonPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/community" element={<Community />} />
        <Route path="/prayers" element={<Prayers />} />
        <Route path="/me" element={<Me />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/stories/:storyId" element={<Story />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </StoreProvider>
  );
}
