import AOS from 'aos';
import './App.css';
import MainLayout from './layouts/MainLayout';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 680, 
      once: true,
      offset: 55,
    });
  }, []);
  return (
    <>
      <MainLayout/>
    </>
  )
}

export default App
