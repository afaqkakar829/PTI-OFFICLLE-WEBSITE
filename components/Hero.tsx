
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onJoin: () => void;
}

const Hero: React.FC<HeroProps> = ({ onJoin }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-green-50/30 pt-16 pb-32">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/90 to-transparent z-10"></div>
        <img 
          src="https://picsum.photos/1920/1080?random=pti-hero" 
          alt="PTI Rally" 
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6">
            Insaaf, Insaniyat, <br />
            <span className="pti-text-gradient">Khuddari</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Join the struggle for a just, compassionate, and self-reliant Pakistan. 
            Under the leadership of Imran Khan, we are building a Naya Pakistan 
            rooted in the Rule of Law.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onJoin}
              className="flex items-center justify-center bg-green-800 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-green-900 transition-all group shadow-lg shadow-green-900/20"
            >
              Join the Movement
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center border-2 border-red-600 text-red-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-red-50 transition-all bg-white/50 backdrop-blur-sm">
              Watch Our Vision
            </button>
          </div>
          
          <div className="mt-16 flex items-center space-x-12 opacity-70">
            <div>
              <p className="text-4xl font-black text-green-800">28</p>
              <p className="text-sm uppercase tracking-wider font-bold text-gray-500">Years of Struggle</p>
            </div>
            <div>
              <p className="text-4xl font-black text-red-600">10M+</p>
              <p className="text-sm uppercase tracking-wider font-bold text-gray-500">Registered Members</p>
            </div>
            <div>
              <p className="text-4xl font-black text-green-800">100%</p>
              <p className="text-sm uppercase tracking-wider font-bold text-gray-500">Dedication</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
