/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Truck, 
  MapPin, 
  Phone, 
  MessageSquare, 
  ChevronRight, 
  CheckCircle2, 
  Info, 
  Calendar, 
  Package, 
  Navigation as NavIcon,
  ShieldCheck,
  Clock,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Configuration
const COMPANY_NAME = "Javed Malik Goods Transport Company - Regd";
const PHONE_NUMBER = "0300 6869185";
const WHATSAPP_NUMBER = "923006869185";
const LOCATION = "Jhang Road, Muzaffargarh, Pakistan";
const GOOGLE_MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Jhang+Road+Muzaffargarh";

// Sound Effects URLs (General UI sounds)
const CLICK_SOUND = "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3";
const SUCCESS_SOUND = "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3";

export default function App() {
  const [formData, setFormData] = useState({
    customerName: '',
    mobileNumber: '',
    pickupLocation: '',
    deliveryLocation: '',
    goodsType: '',
    vehicleType: '',
    approxWeight: '',
    loadingDate: '',
    extraDetails: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const bookingFormRef = useRef<HTMLDivElement>(null);

  const playSound = (url: string) => {
    const audio = new Audio(url);
    audio.play().catch(e => console.log("Audio play blocked by browser"));
  };

  const scrollToForm = () => {
    playSound(CLICK_SOUND);
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    playSound(SUCCESS_SOUND);

    // Construct WhatsApp Message
    const message = `*New Transport Booking Order*%0A
*Customer:* ${formData.customerName}%0A
*Mobile:* ${formData.mobileNumber}%0A
*Pickup:* ${formData.pickupLocation}%0A
*Delivery:* ${formData.deliveryLocation}%0A
*Goods:* ${formData.goodsType}%0A
*Vehicle:* ${formData.vehicleType}%0A
*Weight:* ${formData.approxWeight}%0A
*Date:* ${formData.loadingDate}%0A
*Details:* ${formData.extraDetails || 'None'}`;

    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
      setIsSubmitting(false);
    }, 1000);
  };

  const services = [
    { title: "Cargo Service", description: "Safe and timely cargo delivery across Pakistan.", icon: Package },
    { title: "Freight Forwarding", description: "Efficient freight management for large batches.", icon: NavIcon },
    { title: "Goods Transport", description: "Reliable transport for all kinds of industrial goods.", icon: Truck },
    { title: "Truck Booking", description: "Book dedicated trucks from our large fleet.", icon: ShieldCheck },
    { title: "Pickup Booking", description: "Local pickup services available for smaller loads.", icon: MapPin },
    { title: "Home Delivery", description: "Direct door-to-door delivery services.", icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col p-4 sm:p-6 selection:bg-brand-accent selection:text-white">
      {/* Header Section */}
      <header className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row justify-between items-center bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-4 gap-4">
        <div className="flex flex-col text-center sm:text-left">
          <h1 className="text-xl sm:text-2xl font-black text-brand-primary tracking-tight flex items-center justify-center sm:justify-start gap-2 uppercase">
            <Truck className="w-8 h-8 text-brand-accent" />
            {COMPANY_NAME} <span className="text-[10px] bg-brand-accent/10 text-brand-accent px-2 py-0.5 rounded-full border border-brand-accent/20">REGD</span>
          </h1>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mt-2 text-slate-500 text-sm">
            <span className="flex items-center justify-center sm:justify-start gap-1"><MapPin className="w-4 h-4 text-brand-accent" /> {LOCATION}</span>
            <span className="flex items-center justify-center sm:justify-start gap-1"><Phone className="w-4 h-4 text-brand-accent" /> {PHONE_NUMBER}</span>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <a 
            href={`tel:${PHONE_NUMBER}`} 
            onClick={() => playSound(CLICK_SOUND)} 
            className="flex-1 sm:flex-none bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
          >
            Call Now
          </a>
          <a 
            href={GOOGLE_MAPS_LINK} 
            target="_blank" 
            onClick={() => playSound(CLICK_SOUND)} 
            className="flex-1 sm:flex-none bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
          >
            Get Location
          </a>
        </div>
      </header>

      {/* Bento Grid Main Content */}
      <main className="max-w-7xl w-full mx-auto grid grid-cols-12 gap-4 flex-grow">
        
        {/* Booking Form Card */}
        <div className="col-span-12 lg:col-span-7 bento-card flex flex-col h-full lg:min-h-[600px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-brand-primary">Online Order Booking</h2>
            <span className="text-[11px] text-brand-accent bg-brand-accent/10 font-bold px-3 py-1 rounded-full border border-brand-accent/20 uppercase tracking-tighter">Fast Booking</span>
          </div>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
            <div className="space-y-1">
              <label className="label-text">Customer Name</label>
              <input 
                type="text" 
                name="customerName"
                required 
                value={formData.customerName}
                onChange={handleInputChange}
                className="input-field" 
                placeholder="Enter Name"
              />
            </div>
            <div className="space-y-1">
              <label className="label-text">Mobile Number</label>
              <input 
                type="tel" 
                name="mobileNumber"
                required 
                value={formData.mobileNumber}
                onChange={handleInputChange}
                className="input-field" 
                placeholder="03XX XXXXXXX"
              />
            </div>
            <div className="space-y-1">
              <label className="label-text">Pickup Location</label>
              <input 
                type="text" 
                name="pickupLocation"
                required 
                value={formData.pickupLocation}
                onChange={handleInputChange}
                className="input-field" 
                placeholder="City/Area"
              />
            </div>
            <div className="space-y-1">
              <label className="label-text">Delivery Location</label>
              <input 
                type="text" 
                name="deliveryLocation"
                required 
                value={formData.deliveryLocation}
                onChange={handleInputChange}
                className="input-field" 
                placeholder="Destination City"
              />
            </div>
            <div className="space-y-1">
              <label className="label-text">Goods Type</label>
              <input 
                type="text" 
                name="goodsType"
                required 
                value={formData.goodsType}
                onChange={handleInputChange}
                className="input-field" 
                placeholder="Furniture, Fabric, etc."
              />
            </div>
            <div className="space-y-1">
              <label className="label-text">Vehicle Type</label>
              <select 
                name="vehicleType"
                value={formData.vehicleType}
                onChange={handleInputChange}
                className="input-field appearance-none bg-no-repeat bg-right"
              >
                <option value="">Select Vehicle</option>
                <option value="Mini Pickup (Suzuki)">Mini Pickup (Suzuki)</option>
                <option value="Mazda (6 Wheeler)">Mazda (6 Wheeler)</option>
                <option value="Truck (10 Wheeler)">Truck (10 Wheeler)</option>
                <option value="Trailer (22 Wheeler)">Trailer (22 Wheeler)</option>
                <option value="Container">Container</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="label-text">Approx Weight</label>
              <input 
                type="text" 
                name="approxWeight"
                required 
                value={formData.approxWeight}
                onChange={handleInputChange}
                className="input-field" 
                placeholder="e.g. 500 KG / 2 Tons"
              />
            </div>
            <div className="space-y-1">
              <label className="label-text">Loading Date</label>
              <input 
                type="date" 
                name="loadingDate"
                required 
                value={formData.loadingDate}
                onChange={handleInputChange}
                className="input-field" 
              />
            </div>
            <div className="col-span-1 sm:col-span-2 space-y-1">
              <label className="label-text">Extra Details</label>
              <textarea 
                name="extraDetails"
                value={formData.extraDetails}
                onChange={handleInputChange}
                rows={2} 
                className="input-field resize-none h-20" 
                placeholder="Any special instructions..."
              ></textarea>
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="col-span-1 sm:col-span-2 bg-brand-accent hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2 text-lg active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <MessageSquare className="w-5 h-5" />
              {isSubmitting ? 'Processing...' : 'Book Now & Send WhatsApp'}
            </button>
          </form>
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          {/* Services Card */}
          <div className="bg-brand-primary rounded-2xl p-6 text-white overflow-hidden relative shadow-lg min-h-[290px] flex flex-col">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              Our Services
            </h2>
            <div className="grid grid-cols-2 gap-3 z-10">
              {services.slice(0, 4).map((s, idx) => (
                <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/10 flex flex-col gap-1.5 backdrop-blur-sm group hover:bg-white/10 transition-colors">
                  <s.icon className="w-4 h-4 text-indigo-300" />
                  <span className="text-indigo-300 text-[10px] font-black uppercase tracking-widest">{s.title.split(' ')[0]}</span>
                  <p className="text-xs font-medium leading-tight opacity-90">{s.title}</p>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-6 opacity-60 text-[10px] uppercase font-bold tracking-widest flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-accent" /> Available 24/7 Nationwide
            </div>
            <Truck className="absolute bottom-[-20px] right-[-20px] w-40 h-40 text-white/5 -rotate-12" />
          </div>

          {/* Guide Card */}
          <div className="bento-card flex flex-col flex-grow min-h-[290px]">
            <h2 className="text-xl font-bold text-brand-primary mb-6 flex items-center gap-2">
              <Info className="w-5 h-5 text-brand-accent" />
              How to Book?
            </h2>
            <ul className="space-y-5">
              {[
                { n: "1", t: "Fill your details", d: "Enter your contact info, pickup, and delivery details above." },
                { n: "2", t: "Click Book Now", d: "Your booking will be prepared for WhatsApp automatically." },
                { n: "3", t: "Confirm & Send", d: "Review the filled details in WhatsApp and send to confirm." }
              ].map((step, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <span className="bg-slate-100 text-brand-primary w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold shrink-0 border border-slate-200">
                    {step.n}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-800 leading-none mb-1">{step.t}</p>
                    <p className="text-xs text-slate-500 leading-normal">{step.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto mt-4 py-4 flex flex-col sm:flex-row justify-between items-center text-[10px] sm:text-xs text-slate-500 font-medium px-2 gap-2">
        <p>© {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.</p>
        <div className="flex gap-4">
          <span className="hover:text-brand-accent cursor-pointer transition-colors">Terms of Service</span>
          <span className="hover:text-brand-accent cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-brand-accent cursor-pointer transition-colors px-2 py-0.5 bg-slate-200 rounded text-slate-600">Muzaffargarh</span>
        </div>
      </footer>

      <AnimatePresence>
        {isSubmitting && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-primary/80 backdrop-blur-sm flex items-center justify-center p-4 text-center"
          >
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="bg-white p-10 rounded-2xl max-w-sm w-full shadow-2xl border border-slate-200"
            >
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-brand-primary mb-2">Form Ready!</h3>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">We're opening WhatsApp to submit your order to Javed Malik's team.</p>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1 }}
                  className="bg-green-500 h-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        select {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
          background-position: right 0.5rem center;
          background-size: 1.5em 1.5em;
        }
      `}</style>
    </div>
  );
}
