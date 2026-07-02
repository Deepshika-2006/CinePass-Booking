import React, { useState, useEffect } from 'react';
import { Booking } from '../types';
import { addSystemLog } from '../lib/firebaseService';

interface TicketScreenProps {
  booking: Booking;
  onNavigateHome: () => void;
}

export default function TicketScreen({ booking, onNavigateHome }: TicketScreenProps) {
  const [billExpanded, setBillExpanded] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Simulate push notification trigger on confirm
    const timer = setTimeout(() => {
      setShowNotification(true);
      addSystemLog('info', `Push notification triggered: Showtime reminder registered for ${booking.movieTitle}.`);
    }, 1500);

    return () => clearTimeout(timer);
  }, [booking]);

  const handleDownload = () => {
    addSystemLog('info', `Downloading ticket receipt for Order ${booking.orderId}`);
    
    const snacksTotal = booking.snacks.reduce((sum, s) => sum + s.price * s.quantity, 0);
    const discount = booking.couponDiscount || 0;
    const baseSeatPrice = booking.totalPrice + discount - snacksTotal;

    const snacksText = booking.snacks.length > 0 
      ? booking.snacks.map(s => `  - ${s.name} (Qty: ${s.quantity}) - ₹${s.price * s.quantity}`).join('\n')
      : '  No snacks ordered';

    const ticketContent = `
===================================================
                  CINEPASS TICKET
===================================================
Order ID:      ${booking.orderId}
Movie:         ${booking.movieTitle}
Theater:       ${booking.theaterName}
Location:      ${booking.theaterLocation}
Date:          ${booking.date}
Time:          ${booking.time}
Seats:         ${booking.seats.join(', ')}
Gate Entry:    Gate 03
---------------------------------------------------
Snacks Ordered:
${snacksText}
---------------------------------------------------
Receipt Breakdown:
Ticket Base:   ₹${baseSeatPrice}
Snacks Total:  ₹${snacksTotal}
${discount > 0 ? `Discount Code: -₹${discount} (Code: ${booking.couponCode})\n` : ''}Booking Fees:  ₹20.00
---------------------------------------------------
Grand Total:   ₹${booking.totalPrice + 20.00}
===================================================
          THANK YOU FOR BOOKING WITH CINEPASS
===================================================
`;

    const blob = new Blob([ticketContent.trim()], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CinePass_Ticket_${booking.orderId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleAddToCalendar = () => {
    addSystemLog('info', `Adding showtime event for ${booking.movieTitle} to local device calendar`);
    alert(`Event added! Reminder set for ${booking.date} at ${booking.time}.`);
  };

  return (
    <div className="w-full max-w-xl mx-auto px-5 pt-4 pb-28">
      {/* Push notification toast simulation */}
      {showNotification && (
        <div className="fixed top-5 left-5 right-5 z-50 bg-surface-container border border-secondary/30 rounded-xl p-3 shadow-2xl flex items-center gap-3 animate-bounce">
          <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined text-base">notifications_active</span>
          </div>
          <div className="flex-1 text-xs">
            <p className="font-bold text-on-surface">CINEPASS Push Showtime Reminder</p>
            <p className="text-on-surface-variant font-medium">Your show starts soon! Set to trigger 30m prior to {booking.time}.</p>
          </div>
          <button
            onClick={() => setShowNotification(false)}
            className="text-on-surface-variant hover:text-on-surface text-sm font-bold px-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* Confirmation Header */}
      <div className="flex flex-col items-center mb-8 pt-4">
        <div className="w-16 h-16 bg-secondary-container rounded-full flex items-center justify-center mb-4 cinema-glow drop-shadow-[0_0_12px_rgba(238,152,0,0.5)]">
          <span className="material-symbols-outlined text-on-secondary-container text-4xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
            check_circle
          </span>
        </div>
        <h2 className="font-display font-extrabold text-2xl text-on-surface text-center">Booking Confirmed!</h2>
        <p className="text-xs text-on-surface-variant mt-1 font-semibold tracking-wide">Order ID: {booking.orderId}</p>
      </div>

      {/* Perforated Ticket Wrapper */}
      <div className="glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative mb-6">
        
        {/* Perforated edge light indicators */}
        <div className="absolute left-[-12px] right-[-12px] bottom-[30%] height-6 flex items-center justify-between pointer-events-none z-20">
          <div className="w-6 h-6 rounded-full bg-background border border-white/5 shadow-inner"></div>
          <div className="flex-grow border-b-2 border-dashed border-white/20 mx-3"></div>
          <div className="w-6 h-6 rounded-full bg-background border border-white/5 shadow-inner"></div>
        </div>

        {/* Ticket Header Image Backdrop */}
        <div className="relative h-44 w-full">
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent z-10"></div>
          <div className="w-full h-full bg-cover bg-center opacity-60" style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC_GcA_I3iGlnA1ohIQVdu-1ET67zGdtxJ96OnB608FOnBgZW0vCDA_qQ4PBgXFX7qOV-gF5XtGgtLwuZejuMLaXp_oHs6HWTJYE5M_kjD7RYeB9FIxc6--UiAI8NquXcCdnGErdfllfbX-P5szuDTY1ZFZ0wTAcND1t88b5M4FkiXr7KlOYnRMsgbRWCOf7BYCOEVOSH8sYgH4jSBbSgBY_y88Uk1ZRcLmYQqgLwCpgmQna42oswu9sQ')` }}></div>
          <div className="absolute bottom-5 left-5 z-20">
            <div className="flex gap-2 mb-1.5">
              <span className="px-2 py-0.5 bg-secondary text-on-secondary-container text-[9px] font-extrabold rounded uppercase tracking-wider">
                Trending #1
              </span>
              <span className="px-2 py-0.5 bg-white/10 backdrop-blur-md text-white text-[9px] font-extrabold rounded uppercase tracking-wider">
                IMAX 2D
              </span>
            </div>
            <h3 className="font-display font-extrabold text-xl text-white leading-tight">
              {booking.movieTitle}
            </h3>
            <p className="text-[10px] text-on-surface-variant font-medium uppercase tracking-wide">
              Telugu • Action • Drama • 2h 45m
            </p>
          </div>
        </div>

        {/* Ticket Details Body */}
        <div className="p-5 pb-16 grid grid-cols-2 gap-y-5 bg-surface-container">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-wider text-outline mb-1 font-display">Theater</span>
            <p className="text-xs font-semibold text-on-surface">{booking.theaterName}</p>
            <p className="text-[10px] text-on-surface-variant">{booking.theaterLocation}</p>
          </div>

          <div className="flex flex-col items-end text-right">
            <span className="text-[10px] uppercase font-bold tracking-wider text-outline mb-1 font-display">Date & Time</span>
            <p className="text-xs font-semibold text-on-surface">{booking.date}</p>
            <p className="text-[10px] text-on-surface-variant">{booking.time}</p>
          </div>

          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-wider text-outline mb-1 font-display">Seats</span>
            <p className="text-xs font-bold text-secondary">{booking.seats.join(', ')}</p>
          </div>

          <div className="flex flex-col items-end text-right">
            <span className="text-[10px] uppercase font-bold tracking-wider text-outline mb-1 font-display">Gate Entry</span>
            <p className="text-xs font-semibold text-on-surface">Gate 03</p>
          </div>
        </div>

        {/* QR Section */}
        <div className="p-6 pt-10 flex flex-col items-center bg-surface-container-high border-t border-white/5">
          <div className="p-3.5 bg-white rounded-xl mb-3 shadow-inner">
            <img
              className="w-28 h-28"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC29TvMifHxtfF3CrwDb0u1gXDE61S-cfOuIVIpIhALuDakWfnlUl2HToaSCbY8CfMbhqG4v_n1CDJ9ctA6xEH3pedAMuIrN3jlID4YWhxhAnQvIrs8X-K9EtmSB9DJ6HzVxFyoTFuRf15vM8oWNrIQrEd6ldINl1ENxr33oVRaoKUztn8S0MdFLTUNNAXJaeuWZ1GtFFPtg6YdqqttdyLewLd4cHbU-ECTFmaTR1lW1x5VV-EN2d-WAQ"
              alt="QR Code Ticket Entrance scanner"
            />
          </div>
          <p className="text-[10px] font-bold tracking-[0.2em] text-on-surface-variant mb-6 uppercase">
            Scan At Entrance
          </p>

          {/* Expandable bill summary */}
          <div className="w-full bg-surface-container-lowest/60 rounded-xl p-3.5 border border-white/5">
            <button
              onClick={() => setBillExpanded(!billExpanded)}
              className="w-full flex justify-between items-center text-xs font-semibold text-on-surface cursor-pointer focus:outline-none"
            >
              <span>Bill Receipt Breakdown</span>
              <span className="material-symbols-outlined text-outline">
                {billExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
              </span>
            </button>

            {billExpanded && (() => {
              const snacksTotal = booking.snacks.reduce((sum, s) => sum + s.price * s.quantity, 0);
              const discount = booking.couponDiscount || 0;
              const baseSeatPrice = booking.totalPrice + discount - snacksTotal;
              return (
                <div className="mt-3 space-y-2 text-xs border-t border-white/10 pt-3">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Ticket ({booking.seats.length}x Seats)</span>
                    <span>₹{baseSeatPrice}</span>
                  </div>
                  {booking.snacks.length > 0 && (
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Snacks Bar Items</span>
                      <span>₹{snacksTotal}</span>
                    </div>
                  )}
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-medium">
                      <span>Coupon Discount ({booking.couponCode})</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Booking Fees & CGST</span>
                    <span>₹20.00</span>
                  </div>
                  <div className="border-t border-dashed border-white/10 pt-2 flex justify-between text-on-surface font-extrabold text-sm">
                    <span>Total Paid</span>
                    <span className="text-secondary">₹{booking.totalPrice + 20}</span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-3 mb-6">
        <button
          onClick={handleDownload}
          className="w-full h-12 bg-secondary hover:bg-secondary-container text-on-primary-container font-display text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm font-bold">download</span>
          <span>Download Ticket</span>
        </button>
        <button
          onClick={handleAddToCalendar}
          className="w-full h-12 border border-white/20 hover:bg-white/5 text-on-surface font-display text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">calendar_add_on</span>
          <span>Add to Calendar</span>
        </button>
        <button
          onClick={onNavigateHome}
          className="w-full h-12 border border-secondary text-secondary hover:bg-secondary/5 font-display text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer mt-1"
        >
          <span className="material-symbols-outlined text-sm font-bold">home</span>
          <span>Back to Home Catalogs</span>
        </button>
      </div>
    </div>
  );
}
