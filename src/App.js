import logo from './logo.svg';
import './App.css';
import Navbar from './Navbar.js';
import Hero from './Hero.js';
import ContactForm from './ContactForm.js';
import Footer from './Footer.js';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
