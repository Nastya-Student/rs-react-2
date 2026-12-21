import { BrowserRouter, Route, Routes } from 'react-router';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ErrorPage } from './pages/ErrorPage';
import { Details } from './components/Details';
import { Header } from './components/Header';

export function App() {
  return (
    <BrowserRouter>
      <Header></Header>
      <main>
        <Routes>
          <Route path="home" element={<HomePage></HomePage>}>
            <Route path="character/:id" element={<Details></Details>}></Route>
          </Route>
          <Route path="about" element={<AboutPage></AboutPage>}></Route>
          <Route path="*" element={<ErrorPage></ErrorPage>}></Route>
        </Routes>
      </main>
    </BrowserRouter>
  );
}
