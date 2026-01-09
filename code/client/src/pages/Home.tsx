import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronRight, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';

/**
 * Premium Professional Booking System for Blaz Lights
 * Design: Asymmetric two-column layout with sophisticated typography
 * Colors: Deep Charcoal (#1A1A1A) + Blaz Lights Orange (#FF8C00)
 */

interface Branch {
  id: string;
  name: string;
  location: string;
  phone: string;
  hours: string;
  image: string;
}

interface Service {
  id: string;
  name: string;
  duration: number;
  price: string;
}

interface TimeSlot {
  time: string;
  available: boolean;
}

const branches: Branch[] = [
  {
    id: 'pretoria',
    name: 'Pretoria - Gauteng',
    location: 'Pretoria, Hartbeespoort Dam, Brits',
    phone: '084 062 0079',
    hours: 'Mon-Fri: 8AM-5PM, Sat: 9AM-2PM',
    image: '/images/branch-location-bg.jpg',
  },
  {
    id: 'alberton',
    name: 'Alberton - Gauteng',
    location: 'Alberton, East Rand',
    phone: '084 062 0079',
    hours: 'Mon-Fri: 8AM-5PM, Sat: 9AM-2PM',
    image: '/images/branch-location-bg.jpg',
  },
  {
    id: 'durban',
    name: 'Durban West - KwaZulu-Natal',
    location: 'Durban West, South Coast',
    phone: '031 000 0000',
    hours: 'Mon-Fri: 8AM-5PM, Sat: 9AM-2PM',
    image: '/images/branch-location-bg.jpg',
  },
  {
    id: 'cape-town',
    name: 'Cape Town - Western Cape',
    location: 'Overberg, Eden Route',
    phone: '021 000 0000',
    hours: 'Mon-Fri: 8AM-5PM, Sat: 9AM-2PM',
    image: '/images/branch-location-bg.jpg',
  },
];

const services: Service[] = [
  { id: 'standard', name: 'Standard Restoration', duration: 45, price: 'R450' },
  { id: 'premium', name: 'Premium Restoration', duration: 60, price: 'R650' },
  { id: 'both-lights', name: 'Both Headlights', duration: 90, price: 'R1,200' },
];

const timeSlots: TimeSlot[] = [
  { time: '09:00 AM', available: true },
  { time: '10:00 AM', available: true },
  { time: '11:00 AM', available: false },
  { time: '01:00 PM', available: true },
  { time: '02:00 PM', available: true },
  { time: '03:00 PM', available: true },
];

export default function Home() {
  const [step, setStep] = useState<'hero' | 'branch' | 'service' | 'date' | 'time' | 'confirmation'>('hero');
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  const handleBookingStart = () => {
    setStep('branch');
  };

  const handleBranchSelect = (branch: Branch) => {
    setSelectedBranch(branch);
    setStep('service');
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep('date');
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setStep('time');
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep('confirmation');
  };

  const handleConfirmBooking = () => {
    // In a real app, this would submit to a backend
    alert('Booking confirmed! You will receive a confirmation email shortly.');
    setStep('hero');
    setSelectedBranch(null);
    setSelectedService(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  const handleReset = () => {
    setStep('hero');
    setSelectedBranch(null);
    setSelectedService(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">BL</span>
            </div>
            <div>
            <div style={{ fontFamily: 'Poppins' }} className="font-bold text-lg text-foreground">Blaz Lights</div>
              <p className="text-xs text-muted-foreground">Headlight Restoration</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleReset}
            className="text-sm"
          >
            Reset
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      {step === 'hero' && (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(/images/hero-car-restoration.jpg)',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          <div className="relative z-10 text-center text-white max-w-2xl mx-auto px-4">
            <div className="mb-6">
              <h2 className="font-display text-5xl md:text-6xl font-bold mb-4 leading-tight">
                Restore Your Headlights
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-8">
                Professional restoration that brings your lights back to life
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={handleBookingStart}
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 text-lg"
              >
                Book Now
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white text-white hover:bg-white/20 font-semibold px-8 py-6 text-lg"
              >
                Learn More
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Branch Selection */}
      {step === 'branch' && (
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="mb-12">
              <h2 className="font-display text-4xl font-bold text-foreground mb-2">
                Select Your Branch
              </h2>
              <div className="accent-bar w-16 mb-4"></div>
              <p className="text-muted-foreground text-lg">
                Choose the location closest to you
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {branches.map((branch) => (
                <Card
                  key={branch.id}
                  className="overflow-hidden hover:shadow-premium transition-smooth cursor-pointer group"
                  onClick={() => handleBranchSelect(branch)}
                >
                  <div className="relative h-48 overflow-hidden bg-secondary">
                    <img
                      src={branch.image}
                      alt={branch.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display font-bold text-xl text-foreground mb-4">
                      {branch.name}
                    </h3>

                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-muted-foreground">{branch.location}</p>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-muted-foreground">{branch.phone}</p>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-muted-foreground">{branch.hours}</p>
                      </div>
                    </div>

                    <Button
                      className="w-full mt-6 bg-primary hover:bg-primary/90 text-white"
                      onClick={() => handleBranchSelect(branch)}
                    >
                      Select This Branch
                      <ChevronRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service Selection */}
      {step === 'service' && selectedBranch && (
        <section className="py-16 md:py-24">
          <div className="container max-w-3xl">
            <div className="mb-12">
              <Button
                variant="ghost"
                onClick={() => setStep('branch')}
                className="mb-4 text-muted-foreground hover:text-foreground"
              >
                ← Back to Branches
              </Button>

              <h2 className="font-display text-4xl font-bold text-foreground mb-2">
                Select Service
              </h2>
              <div className="accent-bar w-16 mb-4"></div>
              <p className="text-muted-foreground text-lg">
                Booking for <span className="font-semibold text-foreground">{selectedBranch.name}</span>
              </p>
            </div>

            <div className="space-y-4">
              {services.map((service) => (
                <Card
                  key={service.id}
                  className="p-6 hover:shadow-premium transition-smooth cursor-pointer border-2 border-transparent hover:border-primary"
                  onClick={() => handleServiceSelect(service)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display font-bold text-lg text-foreground">
                      {service.name}
                    </h3>
                    <span className="text-2xl font-bold text-primary">{service.price}</span>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {service.duration} minutes
                    </span>
                  </div>

                  <Button
                    className="w-full mt-4 bg-primary hover:bg-primary/90 text-white"
                    onClick={() => handleServiceSelect(service)}
                  >
                    Choose This Service
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Date Selection */}
      {step === 'date' && selectedBranch && selectedService && (
        <section className="py-16 md:py-24">
          <div className="container max-w-3xl">
            <div className="mb-12">
              <Button
                variant="ghost"
                onClick={() => setStep('service')}
                className="mb-4 text-muted-foreground hover:text-foreground"
              >
                ← Back to Services
              </Button>

              <h2 className="font-display text-4xl font-bold text-foreground mb-2">
                Select Date
              </h2>
              <div className="accent-bar w-16 mb-4"></div>
              <p className="text-muted-foreground text-lg">
                {selectedService.name} • {selectedBranch.name}
              </p>
            </div>

            <Card className="p-8">
              <div className="space-y-4">
                {['Tomorrow', 'Next 2 Days', 'Next 3 Days', 'Next Week'].map((label, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleDateSelect(label)}
                    className="w-full p-4 text-left border-2 border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
                  >
                    <p className="font-semibold text-foreground">{label}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(Date.now() + (idx + 1) * 86400000).toLocaleDateString('en-ZA', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Time Selection */}
      {step === 'time' && selectedBranch && selectedService && selectedDate && (
        <section className="py-16 md:py-24">
          <div className="container max-w-3xl">
            <div className="mb-12">
              <Button
                variant="ghost"
                onClick={() => setStep('date')}
                className="mb-4 text-muted-foreground hover:text-foreground"
              >
                ← Back to Dates
              </Button>

              <h2 className="font-display text-4xl font-bold text-foreground mb-2">
                Select Time
              </h2>
              <div className="accent-bar w-16 mb-4"></div>
              <p className="text-muted-foreground text-lg">
                {selectedDate}
              </p>
            </div>

            <Card className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => slot.available && handleTimeSelect(slot.time)}
                    disabled={!slot.available}
                    className={`p-4 rounded-lg font-semibold transition-all ${
                      slot.available
                        ? 'border-2 border-border hover:border-primary hover:bg-primary/5 cursor-pointer text-foreground'
                        : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Confirmation */}
      {step === 'confirmation' && selectedBranch && selectedService && selectedDate && selectedTime && (
        <section className="py-16 md:py-24">
          <div className="container max-w-2xl">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-green-600" />
                </div>
              </div>

              <h2 className="font-display text-4xl font-bold text-foreground mb-2">
                Booking Confirmed!
              </h2>
              <p className="text-muted-foreground text-lg">
                Your appointment has been scheduled. Check your email for confirmation details.
              </p>
            </div>

            <Card className="p-8 mb-8 bg-secondary/30 border-2 border-primary/20">
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Branch</p>
                  <p className="font-display font-bold text-lg text-foreground">
                    {selectedBranch.name}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Service</p>
                  <p className="font-display font-bold text-lg text-foreground">
                    {selectedService.name}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Date</p>
                    <p className="font-display font-bold text-lg text-foreground">
                      {selectedDate}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Time</p>
                    <p className="font-display font-bold text-lg text-foreground">
                      {selectedTime}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-1">Price</p>
                  <p className="font-display font-bold text-2xl text-primary">
                    {selectedService.price}
                  </p>
                </div>
              </div>
            </Card>

            <div className="space-y-3">
              <Button
                size="lg"
                onClick={handleConfirmBooking}
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-6"
              >
                Complete Booking
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleReset}
                className="w-full"
              >
                Book Another Appointment
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
