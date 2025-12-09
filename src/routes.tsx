import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: '首页',
    path: '/',
    element: <Home />,
    visible: true
  },
  {
    name: '关于我',
    path: '/about',
    element: <About />,
    visible: true
  },
  {
    name: '技能',
    path: '/skills',
    element: <Skills />,
    visible: true
  },
  {
    name: '项目',
    path: '/projects',
    element: <Projects />,
    visible: true
  },
  {
    name: '博客',
    path: '/blog',
    element: <Blog />,
    visible: true
  },
  {
    name: '博客详情',
    path: '/blog/:id',
    element: <BlogDetail />,
    visible: false
  },
  {
    name: '联系',
    path: '/contact',
    element: <Contact />,
    visible: true
  }
];

export default routes;
