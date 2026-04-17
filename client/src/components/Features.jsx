import React from 'react';
import { Zap, ShieldCheck, Award } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-blue-500" />,
      title: 'Fast & Easy',
      description: 'Quickly download any video from popular platforms with just a few clicks.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-green-500" />,
      title: 'Secure & Safe',
      description: 'We prioritize your privacy and security. No registration or software installation required.'
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-500" />,
      title: 'High Quality',
      description: 'Get the best available quality for your downloads, from 480p up to 4K and high-bitrate audio.'
    }
  ];

  return (
    <div className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="mb-6 inline-flex p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm group-hover:shadow-md transition-shadow">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 dark:text-white">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
