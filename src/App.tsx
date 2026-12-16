import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EducationAndContact } from './components/EducationAndContact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { PROFILE } from './data/resume';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
      setCopiedField(null);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setToastMessage(`${label} copied to clipboard`);
    } catch {
      setToastMessage(`Copy failed — ${value}`);
    }
  };

  return (
    <>
      <div className="page-backdrop" aria-hidden="true" />
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        <Hero copiedField={copiedField} onCopy={handleCopy} />
        <Experience />
        <Projects />
        <Skills />
        <EducationAndContact copiedField={copiedField} onCopy={handleCopy} />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; TypeScript.
          </span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} color="var(--accent)" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}

export default App;
