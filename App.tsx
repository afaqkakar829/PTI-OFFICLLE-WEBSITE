
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import ChatAssistant from './components/ChatAssistant';
import { NEWS_ITEMS } from './constants';
import { Calendar, ChevronRight, Share2, Heart } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onNavigate={scrollToSection} />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home">
          <Hero onJoin={() => scrollToSection('membership')} />
        </section>

        {/* News Section (2nd Section) */}
        <section id="news" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <span className="text-red-600 font-bold uppercase tracking-widest text-sm">Latest Updates</span>
                <h2 className="text-4xl font-extrabold text-gray-900 mt-2">News from the Frontlines</h2>
              </div>
              <button className="text-green-700 font-bold flex items-center hover:underline">
                View All News <ChevronRight className="ml-1 w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {NEWS_ITEMS.map((item) => (
                <article key={item.id} className="group cursor-pointer bg-white p-4 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative overflow-hidden rounded-3xl mb-6">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-800">
                      {item.category}
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {item.date}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-2 mb-6">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center justify-between border-t border-gray-100 pt-6 pb-2">
                      <button className="text-red-600 font-bold flex items-center">
                        Read More <ChevronRight className="ml-1 w-4 h-4" />
                      </button>
                      <div className="flex space-x-3 text-gray-400">
                        <Share2 className="w-5 h-5 hover:text-green-600" />
                        <Heart className="w-5 h-5 hover:text-red-600" />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Manifesto Section */}
        <Manifesto />

        {/* Membership Section */}
        <section id="membership" className="py-24 bg-green-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                  Be a Part of the <br />
                  <span className="text-red-500 underline decoration-white decoration-4 underline-offset-8">Revolution</span>
                </h2>
                <p className="text-xl text-green-100 mb-10 leading-relaxed">
                  Every voice matters. Every registration strengthens our resolve. 
                  Join millions of Pakistanis who are tired of the status quo and 
                  want to build a brighter, fairer future for the next generation.
                </p>
                <ul className="space-y-4 mb-10">
                  {['Official Digital Membership Card', 'Vote in Internal Party Elections', 'Exclusive Policy Briefings', 'Volunteer Opportunities'].map((item) => (
                    <li key={item} className="flex items-center space-x-3">
                      <div className="bg-red-600 rounded-full p-1">
                        <ChevronRight className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-3xl p-8 shadow-2xl">
                <form action="https://formsubmit.co/afaqkakar2@email.com" method="POST" className="space-y-6">
                  {/* FormSubmit Configuration */}
                  <input type="hidden" name="_subject" value="New PTI 804 Membership Registration" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />
                  
                  <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="full_name"
                      required
                      placeholder="Enter your full name"
                      className="w-full px-6 py-4 rounded-xl border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">CNIC Number</label>
                    <input 
                      type="text" 
                      name="cnic"
                      required
                      placeholder="XXXXX-XXXXXXX-X"
                      className="w-full px-6 py-4 rounded-xl border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      placeholder="your@email.com"
                      className="w-full px-6 py-4 rounded-xl border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-red-600 text-white font-black py-5 rounded-2xl text-xl hover:bg-red-700 transition-all shadow-lg hover:shadow-red-600/30"
                  >
                    REGISTER NOW
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-4">
                    By registering, you agree to our Terms of Service and Code of Conduct.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="bg-green-700 p-2 rounded-lg">
                  <span className="text-2xl font-black">PTI 804</span>
                </div>
                <span className="text-2xl font-bold">Pakistan Tehreek-e-Insaf</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                Justice, Humanity, and Self-Esteem. Pakistan's largest political party 
                striving for a corruption-free society and equal rights for all.
              </p>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors">
                    <span className="capitalize text-xs font-bold">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Manifesto</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Leadership</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Donate</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-gray-400">
                <li>Central Secretariat, Islamabad</li>
                <li>Email: info@insaf.pk</li>
                <li>Phone: +92 (51) 123-4567</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Pakistan Tehreek-e-Insaf. Conceptual website for educational purposes.</p>
          </div>
        </div>
      </footer>

      <ChatAssistant />
    </div>
  );
};

export default App;
