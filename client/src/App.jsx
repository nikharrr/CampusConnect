import { Switch, Route } from 'wouter';
import { queryClient } from './lib/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from './components/ui/toaster';
import { TooltipProvider } from './components/ui/tooltip';
import { ThemeProvider } from './components/ThemeProvider';
import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import NoticeBoard from './pages/NoticeBoard';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Reports from './pages/Reports';
import Faculty from './pages/Faculty';
import Assignments from './pages/Assignments';
import StudentInfo from './pages/StudentInfo';
import Timetable from './pages/Timetable';
import NotFound from './pages/not-found';

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/notices" component={NoticeBoard} />
      <Route path="/courses" component={Courses} />
      <Route path="/courses/:id" component={CourseDetail} />
      <Route path="/reports" component={Reports} />
      <Route path="/faculty" component={Faculty} />
      <Route path="/assignments" component={Assignments} />
      <Route path="/student-info" component={StudentInfo} />
      <Route path="/timetable" component={Timetable} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="flex h-screen overflow-hidden">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Header onMenuClick={() => setIsSidebarOpen(true)} />
              <main className="flex-1 overflow-y-auto">
                <Router />
              </main>
            </div>
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
