import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import Experience from './sections/Experience/Experience';
import Projects from './sections/Projects/Projects';
import Education from './sections/Education/Education';
import Contact from './sections/Contact/Contact';
import './App.css';

function App() {
    return (
        <ThemeProvider>
            <div className="App">
                <Navbar />
                <main>
                    <Hero />
                    <About />
                    <Skills />
                    <Experience />
                    <Projects />
                    <Education />
                    <Contact />
                </main>
                <footer className="footer">
                    <div className="container">
                        <p>&copy; {new Date().getFullYear()} Sanath Kumar Nedunuri. All rights reserved.</p>
                    </div>
                </footer>
            </div>
        </ThemeProvider>
    );
}

export default App;
