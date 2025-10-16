import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import fb from '../assets/fb.png';
import twt from '../assets/twt.png';
import ig from '../assets/ig.png';
import { Link } from 'react-router-dom';

function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .send(
        'service_8etamay', // 🔹 Replace with your EmailJS service ID
        'template_ej1nw2d', // 🔹 Replace with your EmailJS template ID
        {
          from_name: `${formData.firstName} ${formData.lastName}`,
          from_email: formData.email,
          phone: formData.phone,
          message: formData.message,
          to_name: 'C.E. Fragrance Team',
        },
        'y9eqB_Rg9CYOSPhoa' // 🔹 Replace with your EmailJS public key
      )
      .then(
        (result) => {
          console.log('Email sent successfully:', result.text);
          setStatusMessage('✅ We have received your message. Thank you for contacting us!');
          setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
        },
        (error) => {
          console.error('Email sending failed:', error.text);
          setStatusMessage('❌ Something went wrong. Please try again.');
        }
      );
  };

  return (
    <div className="product-app">
      <header className="product-header flex items-center justify-between bg-white px-6 sm:px-10 py-4">
        <div className="product-header-container flex items-center gap-[230px] sm:gap-[300px] w-full">
          <div className="brand text-3xl sm:text-5xl text-black">C.E. Fragrance</div>
          <nav className="product-nav-menu">
            <ul className="product-nav-list flex gap-4 sm:gap-24 list-none m-0 p-0">
              <li><Link to="/" className="product-nav-link uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition">HOME</Link></li>
              <li><Link to="/product" className="product-nav-link uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition">PRODUCTS</Link></li>
              <li><Link to="/about" className="product-nav-link uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition">ABOUT US</Link></li>
              <li><Link to="/contact" className="product-nav-link uppercase font-medium text-sm sm:text-base text-black hover:text-gray-600 transition">CONTACT US</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        <h4 className="text-2xl sm:text-2xl font-normal mb-4 uppercase mt-[50px]">Contact Us by E-mail</h4>
      </div>

      <div className="contact-page bg-white min-h-screen px-6 sm:px-20 py-20 relative z-10 flex flex-col items-center justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[0px] max-w-5xl mx-auto">
          {/* Left Side: Message & Social */}
          <div className="space-y-6 w-[240px] text-left font-khula">
            <p style={{ fontFamily: 'Khula, sans-serif'}} className="text-[10px] sm:text-[12px] leading-relaxed font-light font-khula">
              Our C.E. Fragrance Advisors would be delighted to assist you as you explore our collection and discover the fragrance that tells your story.
            </p>
            <p  style={{ fontFamily: 'Khula, sans-serif'}} className="text-[10px] sm:text-[12px] leading-relaxed font-khula">
              Our service is available Monday to Saturday from 9:00 AM to 9:00 PM and Sunday from 11:00 AM to 7:00 PM (EST).
            </p>
            <div className="flex gap-4 mt-4">
              <img src={fb} alt="Facebook" className="w-6 h-6 cursor-pointer hover:opacity-70 transition" />
              <img src={twt} alt="Twitter" className="w-6 h-6 cursor-pointer hover:opacity-70 transition" />
              <img src={ig} alt="Instagram" className="w-6 h-6 cursor-pointer hover:opacity-70 transition" />
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <form onSubmit={sendEmail} className="space-y-6 font-khula" style={{ fontFamily: 'Khula, sans-serif'}}>
            <h3 className="text-[13px] font-bold text-left" style={{ fontFamily: 'Khula, sans-serif'}}>Your Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="*First Name" className="border px-4 py-2 text-[12px]" required />
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="*Last Name" className="border px-4 py-2 text-[12px]" required />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="*Email" className="border px-4 py-2 text-[12px] sm:col-span-2" required />
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="*Mobile Phone" className="border px-4 py-2 text-[12px] sm:col-span-2" required />
            </div>
            <h3 className="text-[13px] font-bold text-left" style={{ fontFamily: 'Khula, sans-serif'}}>Your Request</h3>
            <textarea name="message" value={formData.message} onChange={handleChange} placeholder="*Your Message" className="border px-4 py-2 text-[12px] w-full h-32 resize-none" required></textarea>
            <div className="flex justify-start">
              <button type="submit" className="bg-black text-white px-9 py-2.5 uppercase text-[15px] hover:bg-gray-800 transition rounded">
                Send
              </button>
            </div>
            {statusMessage && (
              <p className="text-sm mt-4 text-green-600 font-medium">{statusMessage}</p>
            )}
            <div className="mt-16 text-xs text-gray-500 w-[560px] leading-relaxed text-left opacity-80">
              Fields marked with an asterisk are compulsory. <br />
              C.E. Fragrance is the data controller responsible for processing your information. The details you provide are necessary to handle your request and respond to your inquiries. For more information about how we process your personal data and to understand your rights, please consult our Privacy Policy or contact us directly via our Customer Care form.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
