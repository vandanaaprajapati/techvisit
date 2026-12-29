// import React from "react";
// import logo from "../assets/logo/techvisit-logo.webp";
// import {
//   FaFacebookF,
//   FaInstagram,
//   // FaTwitter,
//   FaLinkedinIn,
//   FaMapMarkerAlt,
//   FaEnvelope,
//   FaPhoneAlt,
// } from "react-icons/fa";

// import { Link } from "react-router-dom";
// const footerLinks = [
//   { label: "Home", path: "/" },
//   { label: "About Us", path: "/about" },
//   { label: "Products", path: "/hardware" },
//   { label: "Services", path: "/service" },
//   { label: "Solutions", path: "/network_solutions" },
//   { label: "Clients", path: "/client" },
//   { label: "Contact", path: "/contact" },
// ];
// const Footer = () => {
//   return (
//     <footer className="relative mt-20 bg-[#464750] text-white pt-20 pb-2 px-4">
//       {/* Cards inside footer with negative margin for overlap effect */}
//       <div className="w-full max-w-6xl mx-auto -mt-32 mb-10 px-4">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {/* Address */}
//           <div className="bg-[#52535f] bg-opacity-90 backdrop-blur-md p-6 rounded-xl shadow-2xl border border-gray-500 text-center hover:-translate-y-1 transition-transform duration-300">
//             <FaMapMarkerAlt className="text-2xl text-[#f33734] mx-auto mb-2" />
//             <h4 className="text-xl font-semibold text-[#b5b5b5] mb-2">Our Address</h4>
//             <p className="text-base">
//                 Unit No 22, Building No. 2(A3), Sector 1,<br />
//              Millennium Business Park, Mahape,<br />
//               Navi Mumbai - 400 703.
//             </p>
//           </div>

//           {/* Email */}
//           <div className="bg-[#52535f] bg-opacity-90 backdrop-blur-md p-6 rounded-xl shadow-2xl border border-gray-500 text-center hover:-translate-y-1 transition-transform duration-300">
//             <FaEnvelope className="text-2xl text-[#ffe732] mx-auto mb-2" />
//             <h4 className="text-xl font-semibold text-[#b5b5b5] mb-2">Our Mailbox</h4>
//             <p className="text-lg">info@techvisit.co.in</p>
//           </div>

//           {/* Phone */}
//           <div className="bg-[#52535f] bg-opacity-90 backdrop-blur-md p-6 rounded-xl shadow-2xl border border-gray-500 text-center hover:-translate-y-1 transition-transform duration-300">
//             <FaPhoneAlt className="text-2xl text-[#32a9ee] mx-auto mb-2" />
//             <h4 className="text-xl font-semibold text-[#b5b5b5] mb-2">Our Phone</h4>
//             <p className="text-lg">
//               022 3573 0600<br />
//               +91 8655452001
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Logo and Social Icons */}
//       <div className="flex flex-col items-center">
//         <img src={logo} alt="Tech Visit" className="h-16 md:h-28 mb-8 rounded-xl bg-white p-2" />

//         <div className="flex gap-4 mb-8">
//           {[
//             // { icon: <SiX />, color: "#1DA1F2" },
//             { icon: <FaFacebookF />, color: "#4267B2" },
//             { icon: <FaLinkedinIn />, color: "#0e76a8" },
//             { icon: <FaInstagram />, color: "#E1306C" },
//           ].map(({ icon, color }, idx) => (
//             <div
//               key={idx}
//               className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-md transform hover:-translate-y-1 transition-all duration-300"
//               style={{ color }}
//             >
//               {icon}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Footer Nav and Copyright */}
//       <div className="text-center space-y-4">
//   <div className="flex flex-wrap justify-center gap-0 lg:gap-5 text-lg">
//   {footerLinks.map(({ label, path }, idx) => (
//     <Link
//       to={path}
//       key={idx}
//       className="px-4 py-2 rounded-full cursor-pointer transition-all duration-300 hover:bg-[#9ed0ed] hover:text-black"
//     >
//       {label}
//     </Link>
//   ))}
// </div>


//         <p className="text-base text-[#b5b5b5] pt-3 border-t container mx-auto border-gray-50 ">
//           © Copyright 2024. All Rights Reserved by{" "}
//           <span className="text-white font-semibold">Tech Visit</span>
//         </p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
 import { 
  FaFacebookF, 
  FaInstagram, 
  FaWhatsapp, 
  FaLinkedinIn 
} from "react-icons/fa";
import logo from "../assets/logo/techvisit-logo.webp";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#020617] via-[#062981] to-[#0a192f] text-gray-300 px-6 md:px-20 py-6">
      
      {/* Top Section */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-5">
        
        {/* Left Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-4">
            Start using TechVisit today.
          </h2>

          <p className="text-gray-400 mb-3">
            Need help or info? Connect with us on Facebook, WhatsApp, Instagram & LinkedIn.
          </p>

          {/* Social Icons */}
          <div className="flex gap-5 text-xl">
            
            {/* Facebook */}
            <a 
              href="https://www.facebook.com/TechVisitItPvtLtd" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition"
            >
              <FaFacebookF />
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/912235730600" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-green-500 transition"
            >
              <FaWhatsapp />
            </a>

            {/* Instagram */}
            <a 
              href="https://www.instagram.com/techvisit_it" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition"
            >
              <FaInstagram />
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/company/tech-visit-it-private-limited" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Right Illustration */}
       <div className="flex justify-center md:justify-end">
  <div className="bg-white/90 p-3 rounded-xl shadow-lg">
    <img
      src={logo}
      alt="TechVisit Logo"
      className="w-28 md:w-32 object-contain"
    />
  </div>
</div>
      </div>

      {/* Bottom Section */}
      <div className="grid md:grid-cols-4 gap-10 border-t border-gray-700 pt-3">

        {/* Logo + Description */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">
            TechVisit
          </h3>
         <p className="text-sm text-gray-400">
  Delivering advanced IT infrastructure, cybersecurity, networking, and cloud solutions across India with reliable support and enterprise-grade technology.
</p>
        </div>

        {/* Links */}
       <div>
  <h4 className="text-white mb-3 font-medium">Links</h4>
  <ul className="space-y-2 text-sm">
    
    <li>
      <Link to="/" className="hover:text-white transition">
        Home
      </Link>
    </li>
<li>
      <Link to="/about" className="hover:text-white transition">
        About
      </Link>
    </li>
    <li>
      <Link to="/hardware" className="hover:text-white transition">
        Products
      </Link>
    </li>

    

  </ul>
</div>

<div>
  <ul className="space-y-2 text-sm">
    
  

    <li>
      <Link to="/service" className="hover:text-white transition">
        Services
      </Link>
    </li>

    <li>
      <Link to="/network-solutions" className="hover:text-white transition">
        Solutions
      </Link>
    </li>

    <li>
      <Link to="/client" className="hover:text-white transition">
        Clients
      </Link>
    </li>

    <li>
      <Link to="/contact" className="hover:text-white transition">
        Contact
      </Link>
    </li>

  </ul>
</div>

        {/* Contact Section */}
        <div>
        
         <div>
  <h4 className="text-white mb-3 font-medium">Contact Us</h4>

  {/* Email */}
  <div className="flex items-start gap-3 mb-2">
    <FaEnvelope className="mt-1 text-yellow-400" />
    <p className="text-sm">info@techvisit.in</p>
  </div>

  {/* Phone */}
  <div className="flex items-start gap-3 mb-2">
    <FaPhoneAlt className="mt-1 text-blue-400" />
    <p className="text-sm">022 3573 0600</p>
  </div>

  {/* Address */}
  <div className="flex items-start gap-3">
    <FaMapMarkerAlt className="mt-1 text-red-400" />
    <p className="text-sm leading-relaxed">
      Unit No 22, Building No. 2(A3), Sector 1,<br />
      Millennium Business Park, Mahape,<br />
      Navi Mumbai - 400 703.
    </p>
  </div>
</div>

     
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-gray-500 text-sm mt-3  border-t border-gray-700 pt-2">
        © 2024 TechVisit. All rights reserved by techvisit.
      </div>
    </footer>
  );
}