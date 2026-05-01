import { useEffect } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import PainPoints from './components/PainPoints/PainPoints';
import Gallery from './components/Gallery/Gallery';
import Services from './components/Services/Services';
import Pricing from './components/Pricing/Pricing';
import Process from './components/Process/Process';
import Partners from './components/Partners/Partners';
import Reviews from './components/Reviews/Reviews';
import ContactForm from './components/ContactForm/ContactForm';
import Footer from './components/Footer/Footer';

function useFadeInObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

const App: React.FC = () => {
  useFadeInObserver();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <Gallery />
        <Services />
        <Pricing />
        <Process />
        <Partners />
        <Reviews />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
};

export default App;
