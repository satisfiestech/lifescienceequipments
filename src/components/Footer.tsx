import React from 'react';
import { Link } from 'react-router-dom';
import { Beaker, Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_NAME, CONTACT_EMAIL, ISO_CERT, GSTIN } from '../lib/constants';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Beaker className="h-8 w-8 text-blue-400" />
              <span className="font-bold text-xl">{COMPANY_NAME}</span>
            </div>
            <p className="text-gray-300 mb-4">
              Leading supplier of laboratory equipment and chemicals across India. 
              Trusted by research institutions and industries for over a decade.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <p>{ISO_CERT}</p>
              <p>GSTIN: {GSTIN}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/catalog" className="text-gray-300 hover:text-white transition-colors">Catalog</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300 text-sm">{CONTACT_EMAIL}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300 text-sm">+91 22 2800 1234</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-gray-300 text-sm">Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 {COMPANY_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;