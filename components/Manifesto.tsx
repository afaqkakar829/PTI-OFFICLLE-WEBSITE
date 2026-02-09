
import React from 'react';
import * as Icons from 'lucide-react';
import { MANIFESTO_POINTS } from '../constants';

const Manifesto: React.FC = () => {
  return (
    <section id="manifesto" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our Core Pillars</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our vision is built on the principles of Riyasat-e-Madina, focusing on equality, 
            justice, and the welfare of every Pakistani citizen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MANIFESTO_POINTS.map((point, index) => {
            const IconComponent = (Icons as any)[point.icon];
            return (
              <div 
                key={index}
                className="bg-gray-50 p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all transform hover:-translate-y-2 group"
              >
                <div className="w-14 h-14 bg-white text-green-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-green-700 group-hover:text-white transition-colors">
                  {IconComponent && <IconComponent className="w-8 h-8" />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{point.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
