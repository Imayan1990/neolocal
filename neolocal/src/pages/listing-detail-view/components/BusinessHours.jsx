import React from 'react';
import Icon from '../../../components/AppIcon';

const BusinessHours = ({ hours = {}, pricing = {} }) => {
  const defaultHours = {
    monday: { open: "09:00", close: "17:00", closed: false },
    tuesday: { open: "09:00", close: "17:00", closed: false },
    wednesday: { open: "09:00", close: "17:00", closed: false },
    thursday: { open: "09:00", close: "17:00", closed: false },
    friday: { open: "09:00", close: "17:00", closed: false },
    saturday: { open: "10:00", close: "16:00", closed: false },
    sunday: { closed: true }
  };

  const defaultPricing = {
    range: "$$",
    description: "Moderate pricing",
    details: [
      "Consultation: $50-100",
      "Basic Service: $100-200",
      "Premium Service: $200-500"
    ]
  };

  const businessHours = { ...defaultHours, ...hours };
  const businessPricing = { ...defaultPricing, ...pricing };

  const getCurrentStatus = () => {
    const now = new Date();
    const currentDay = now?.toLocaleLowerCase()?.substring(0, 3);
    const currentTime = now?.getHours() * 100 + now?.getMinutes();

    const dayMap = {
      sun: 'sunday',
      mon: 'monday',
      tue: 'tuesday',
      wed: 'wednesday',
      thu: 'thursday',
      fri: 'friday',
      sat: 'saturday'
    };

    const todayHours = businessHours?.[dayMap?.[currentDay]];
    
    if (!todayHours || todayHours?.closed) {
      return { isOpen: false, status: 'Closed' };
    }

    const openTime = parseInt(todayHours?.open?.replace(':', ''));
    const closeTime = parseInt(todayHours?.close?.replace(':', ''));

    if (currentTime >= openTime && currentTime < closeTime) {
      return { isOpen: true, status: 'Open now' };
    } else {
      return { isOpen: false, status: 'Closed' };
    }
  };

  const formatTime = (time) => {
    if (!time) return '';
    const [hours, minutes] = time?.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const { isOpen, status } = getCurrentStatus();

  const dayNames = {
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    sunday: 'Sunday'
  };

  return (
    <div className="space-y-6">
      {/* Hours Section */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground flex items-center">
            <Icon name="Clock" size={18} className="mr-2 text-primary" />
            Hours
          </h3>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isOpen ? 'bg-success' : 'bg-destructive'}`} />
            <span className={`text-sm font-medium ${isOpen ? 'text-success' : 'text-destructive'}`}>
              {status}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          {Object.entries(businessHours)?.map(([day, schedule]) => (
            <div key={day} className="flex justify-between items-center py-1">
              <span className="text-foreground font-medium capitalize">
                {dayNames?.[day]}
              </span>
              <span className="text-muted-foreground">
                {schedule?.closed ? (
                  'Closed'
                ) : (
                  `${formatTime(schedule?.open)} - ${formatTime(schedule?.close)}`
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Pricing Section */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="font-semibold text-foreground flex items-center mb-4">
          <Icon name="DollarSign" size={18} className="mr-2 text-primary" />
          Pricing
        </h3>

        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <span className="text-2xl font-bold text-primary">{businessPricing?.range}</span>
            <span className="text-muted-foreground">{businessPricing?.description}</span>
          </div>

          {businessPricing?.details && businessPricing?.details?.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Service Pricing:</h4>
              <ul className="space-y-1">
                {businessPricing?.details?.map((item, index) => (
                  <li key={index} className="text-muted-foreground text-sm flex items-center">
                    <Icon name="Check" size={14} className="mr-2 text-success flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BusinessHours;