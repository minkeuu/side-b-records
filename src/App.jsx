import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Crates from './components/Crates.jsx';
import Sessions from './components/Sessions.jsx';
import Services from './components/Services.jsx';
import Contacts from './components/Contacts.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Crates />
        <Sessions />
        <Services />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
