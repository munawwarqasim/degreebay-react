import React, { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Clock, ChevronLeft, ChevronRight, CheckCircle, Share2, Copy, User, Mail, Phone, MapPin, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import MotionCanvas from '@/components/common/MotionCanvas';
import { supabase } from '@/lib/customSupabaseClient';

const SchedulingPage = () => {
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);
  const [showUserDetailsForm, setShowUserDetailsForm] = useState(false);
  const [userDetails, setUserDetails] = useState({ name: '', email: '', whatsapp: '', city: '' });
  const [bookedSlots, setBookedSlots] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  useEffect(() => {
    const fetchBookedSlots = async () => {
      const { data, error } = await supabase
        .from('bookings')
        .select('meeting_date, meeting_time');
      
      if (error) {
        console.error('Error fetching booked slots:', error);
      } else {
        const slots = data.map(b => `${new Date(b.meeting_date).toISOString().split('T')[0]}T${b.meeting_time}`);
        setBookedSlots(slots);
      }
    };
    fetchBookedSlots();
  }, []);

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    setShowUserDetailsForm(true);
  };

  const handleUserDetailsChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleFinalBooking = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (!userDetails.name || !userDetails.email || !userDetails.whatsapp || !userDetails.city) {
      toast({ title: "⚠️ All fields are required", variant: "destructive" });
      setIsLoading(false);
      return;
    }

    const bookingData = {
      ...userDetails,
      meeting_date: selectedDate.toISOString().split('T')[0],
      meeting_time: selectedTime,
    };

    const { error: insertError } = await supabase.from('bookings').insert([bookingData]);

    if (insertError) {
      toast({ variant: "destructive", title: "Error booking meeting", description: insertError.message });
      setIsLoading(false);
      return;
    }

    try {
      const { error: functionError } = await supabase.functions.invoke('send-booking-confirmation', {
        body: JSON.stringify(bookingData),
      });

      if (functionError) {
        throw new Error(functionError.message);
      }

      const newBookedSlot = `${bookingData.meeting_date}T${bookingData.meeting_time}`;
      setBookedSlots([...bookedSlots, newBookedSlot]);
      setIsBookingConfirmed(true);
      setShowUserDetailsForm(false);
      toast({
        title: "✅ Meeting Booked!",
        description: "A confirmation has been sent to your email.",
      });

    } catch (error) {
      toast({ variant: "destructive", title: "Failed to send confirmation", description: "Your booking is saved, but the confirmation email failed. Please contact support." });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "✅ Link Copied!",
      description: "You can now share the scheduling link.",
    });
  };

  const daysInMonth = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const date = new Date(year, month, 1);
    const days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  }, [currentDate]);

  const firstDayOfMonth = useMemo(() => {
    return new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  }, [currentDate]);

  const timeSlots = [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM"
  ];

  const changeMonth = (offset) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + offset);
      return newDate;
    });
    setSelectedDate(null);
    setSelectedTime(null);
    setShowUserDetailsForm(false);
  };

  const handleDateSelect = (day) => {
    const dayDate = new Date(day);
    dayDate.setHours(0, 0, 0, 0);
    if (dayDate.getDay() !== 0 && dayDate >= tomorrow) {
      setSelectedDate(day);
      setSelectedTime(null);
      setShowUserDetailsForm(false);
    }
  };

  const isDateSelectable = (day) => {
    const dayDate = new Date(day);
    dayDate.setHours(0, 0, 0, 0);
    return dayDate.getDay() !== 0 && dayDate >= tomorrow;
  };

  if (isBookingConfirmed) {
    return (
      <>
        <Helmet>
          <title>Meeting Confirmed - Edulease EdTech</title>
          <meta name="description" content="Your meeting with our onboarding manager is confirmed." />
        </Helmet>
        <div className="pt-24 pb-20 bg-background relative overflow-hidden min-h-screen flex items-center">
          <MotionCanvas />
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="bg-card/80 backdrop-blur-lg border border-border rounded-xl p-8 md:p-12 shadow-2xl"
            >
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">Meeting Confirmed!</h1>
              <p className="text-muted-foreground mb-8">
                Your meeting for <span className="font-bold text-primary">{selectedDate.toLocaleDateString()} at {selectedTime}</span> is booked. A calendar invite has been sent to your email.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={() => toast({ title: "🚧 Feature Not Implemented" })} size="lg" className="group">
                  <Calendar className="mr-2 h-5 w-5" /> Add to Google Calendar
                </Button>
                <Button onClick={() => toast({ title: "🚧 Feature Not Implemented" })} size="lg" variant="outline" className="group">
                  <Share2 className="mr-2 h-5 w-5" /> Share via WhatsApp
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Schedule a Meeting - Edulease EdTech</title>
        <meta name="description" content="Schedule a meeting with our onboarding manager to discuss your educational goals." />
        <link rel="canonical" href="https://eduleaseedtech.com/schedule-onboarding" />
      </Helmet>
      <div className="pt-32 pb-20 bg-background relative overflow-hidden">
        <MotionCanvas />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-3">
              Schedule a Meeting with Our Onboarding Manager
            </h1>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              Available Monday–Saturday, 10:00 AM – 5:00 PM (IST). Bookings are open from the next business day onward.
            </p>
            <Button variant="link" onClick={copyToClipboard} className="mt-2 text-primary">
              <Copy className="mr-2 h-4 w-4" /> Copy Shareable Link
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl shadow-2xl shadow-black/20 p-4 md:p-8 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <Button variant="ghost" size="icon" onClick={() => changeMonth(-1)}>
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <h3 className="text-xl font-semibold text-foreground">
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </h3>
                  <Button variant="ghost" size="icon" onClick={() => changeMonth(1)}>
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day}>{day}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {daysInMonth.map((day) => {
                    const isSelected = selectedDate && day.toDateString() === selectedDate.toDateString();
                    const selectable = isDateSelectable(day);
                    return (
                      <button
                        key={day.toString()}
                        onClick={() => handleDateSelect(day)}
                        disabled={!selectable}
                        className={`h-10 w-10 rounded-full text-sm transition-colors duration-200 flex items-center justify-center
                          ${selectable ? 'hover:bg-primary/20' : 'text-muted-foreground/50 cursor-not-allowed'}
                          ${isSelected ? 'bg-primary text-primary-foreground' : 'text-foreground'}
                        `}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:border-l lg:pl-8 border-border/50">
                <AnimatePresence mode="wait">
                  {!showUserDetailsForm ? (
                    <motion.div
                      key="time-picker"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h4 className="font-semibold text-foreground mb-4 text-center lg:text-left">
                        {selectedDate ? `Available Times for ${selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}` : 'Select a date'}
                      </h4>
                      <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-2">
                        {selectedDate && timeSlots.map(time => {
                          const slotId = `${selectedDate.toISOString().split('T')[0]}T${time}`;
                          const isBooked = bookedSlots.includes(slotId);
                          return (
                            <Button
                              key={time}
                              variant="outline"
                              onClick={() => handleTimeSelect(time)}
                              disabled={isBooked}
                              className="w-full"
                            >
                              {time}
                            </Button>
                          );
                        })}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="user-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      onSubmit={handleFinalBooking}
                    >
                      <h4 className="font-semibold text-foreground mb-4 text-center lg:text-left">
                        Confirm Your Details for <span className="text-primary">{selectedTime}</span>
                      </h4>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <Label htmlFor="name"><User className="inline h-4 w-4 mr-2" />Name</Label>
                          <Input id="name" name="name" value={userDetails.name} onChange={handleUserDetailsChange} required />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="email"><Mail className="inline h-4 w-4 mr-2" />Email</Label>
                          <Input id="email" name="email" type="email" value={userDetails.email} onChange={handleUserDetailsChange} required />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="whatsapp"><Phone className="inline h-4 w-4 mr-2" />WhatsApp Number</Label>
                          <Input id="whatsapp" name="whatsapp" type="tel" value={userDetails.whatsapp} onChange={handleUserDetailsChange} required />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="city"><MapPin className="inline h-4 w-4 mr-2" />City</Label>
                          <Input id="city" name="city" value={userDetails.city} onChange={handleUserDetailsChange} required />
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button type="button" variant="outline" onClick={() => setShowUserDetailsForm(false)} className="w-full" disabled={isLoading}>Back</Button>
                          <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                            {isLoading ? 'Booking...' : 'Confirm'}
                          </Button>
                        </div>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
          
          <div className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-lg border-t border-border p-4 md:hidden z-50">
              <Button size="lg" className="w-full" onClick={handleFinalBooking} disabled={!selectedDate || !selectedTime || !showUserDetailsForm || isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CheckCircle className="mr-2 h-4 w-4" />}
                  {isLoading ? 'Booking...' : 'Book My Meeting'}
              </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SchedulingPage;