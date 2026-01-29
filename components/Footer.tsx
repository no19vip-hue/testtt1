import React from 'react';
import { Code2, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-darker border-t border-white/5 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Code2 className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-white">Flex DEVelopment</span>
          </div>

          <div className="text-gray-500 text-sm flex items-center gap-1">
            تم التطوير بكل <Heart className="w-4 h-4 text-red-500 fill-red-500" /> بواسطة فريق Flex
          </div>

          <div className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;