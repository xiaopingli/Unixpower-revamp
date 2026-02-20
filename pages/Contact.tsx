import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center p-12 bg-white shadow-xl rounded-lg max-w-lg">
        <h1 className="text-3xl font-black text-[#002366] mb-4">CONTACT US</h1>
        <p className="text-gray-500 mb-8">Ready to secure your premises? Our consultants are standing by in Penang.</p>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded border border-gray-100 flex items-center">
            <i className="fas fa-phone-alt text-[#002366] mr-4"></i>
            <div className="text-left">
              <p className="text-xs font-bold text-gray-400 uppercase">Sales Inquiry</p>
              <p className="font-bold">+60 4 646 0000</p>
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded border border-gray-100 flex items-center">
            <i className="fab fa-whatsapp text-green-600 mr-4 text-xl"></i>
            <div className="text-left">
              <p className="text-xs font-bold text-gray-400 uppercase">Direct WhatsApp</p>
              <p className="font-bold">+60 12 345 6789</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
