import React, { useState } from 'react';
import { GARAGE_INFO, SERVICES, VEHICLE_MAKES } from '../data/garageData';
import { 
  Calendar, Phone, MapPin, Clock, MessageSquare, 
  Copy, Check, ExternalLink, Mail 
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function BookingSection({ preselectedService }) {
  const { language, t } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    vehicleMake: '',
    customMake: '',
    vehicleModel: '',
    vehicleYear: '',
    serviceRequired: preselectedService || 'General Vehicle Maintenance',
    preferredDate: '',
    preferredTime: '8:00 AM – 11:00 AM (Morning)',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedData, setConfirmedData] = useState(null);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = language === 'am' ? 'እባክዎ ሙሉ ስምዎን ያስገቡ' : 'Full name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = language === 'am' ? 'እባክዎ ስልክ ቁጥር ያስገቡ' : 'Phone number is required';
    } else if (formData.phone.trim().length < 8) {
      newErrors.phone = language === 'am' ? 'እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ' : 'Please enter a valid phone number';
    }
    const finalMake = formData.vehicleMake === 'Other Make' ? formData.customMake : formData.vehicleMake;
    if (!finalMake || !finalMake.trim()) newErrors.vehicleMake = language === 'am' ? 'የመኪና ብራንድ ይምረጡ' : 'Vehicle make is required';
    if (!formData.vehicleModel.trim()) newErrors.vehicleModel = language === 'am' ? 'የመኪና ሞዴል ያስገቡ' : 'Vehicle model is required';
    if (!formData.serviceRequired) newErrors.serviceRequired = language === 'am' ? 'የሚፈለገውን አገልግሎት ይምረጡ' : 'Please select a service';
    if (!formData.preferredDate) newErrors.preferredDate = language === 'am' ? 'የሚመርጡትን ቀን ይምረጡ' : 'Please select a preferred date';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateWhatsAppUrl = (data) => {
    const make = data.vehicleMake === 'Other Make' ? (data.customMake || 'Other') : data.vehicleMake;
    const cleanNumber = GARAGE_INFO.whatsappNumber.replace(/[^0-9]/g, '');
    
    const message = `*APPOINTMENT INQUIRY - TADESSE ASFAW GETAHUN GARAGE*%0A%0A` +
      `*Customer Name:* ${encodeURIComponent(data.fullName)}%0A` +
      `*Phone Number:* ${encodeURIComponent(data.phone)}%0A` +
      `*Vehicle Make & Model:* ${encodeURIComponent(make)} ${encodeURIComponent(data.vehicleModel)}${data.vehicleYear ? ` (${encodeURIComponent(data.vehicleYear)})` : ''}%0A` +
      `*Requested Service:* ${encodeURIComponent(data.serviceRequired)}%0A` +
      `*Preferred Appointment Date:* ${encodeURIComponent(data.preferredDate)} [${encodeURIComponent(data.preferredTime)}]%0A` +
      `*Additional Message:* ${encodeURIComponent(data.additionalInfo || 'None provided')}%0A%0A` +
      `_Please confirm availability and schedule my inspection slot. Thank you!_`;

    return `https://wa.me/${cleanNumber}?text=${message}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const finalRecord = {
        ...formData,
        finalMake: formData.vehicleMake === 'Other Make' ? formData.customMake : formData.vehicleMake,
        referenceId: `TAG-${Math.floor(100000 + Math.random() * 900000)}`,
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        })
      };

      setConfirmedData(finalRecord);
      setBookingConfirmed(true);
      setIsSubmitting(false);
    }, 500);
  };

  const handleDirectWhatsAppBook = () => {
    if (!validate()) return;
    const url = generateWhatsAppUrl(formData);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = () => {
    if (!confirmedData) return;
    const text = `Tadesse Asfaw Getahun Garage Appointment Request\nRef: ${confirmedData.referenceId}\nCustomer: ${confirmedData.fullName}\nPhone: ${confirmedData.phone}\nVehicle: ${confirmedData.finalMake} ${confirmedData.vehicleModel}\nService: ${confirmedData.serviceRequired}\nPreferred Date: ${confirmedData.preferredDate} (${confirmedData.preferredTime})\nStatus: Pending Garage Confirmation`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-garage-offwhite text-garage-charcoal relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-garage-silver/20 text-garage-charcoal font-semibold text-xs tracking-wider uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-garage-blue"></span>
            {t.booking.tag}
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold italic tracking-tight uppercase text-garage-charcoal mb-4">
            {t.booking.headingPart1} <span className="text-garage-blue">{t.booking.headingPart2}</span>
          </h2>

          <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
            {t.booking.subhead}
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Booking Form (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded p-6 sm:p-10 border border-neutral-300 relative">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-5 mb-8">
              <div>
                <h3 className="font-heading font-bold italic text-2xl text-garage-charcoal uppercase tracking-wide">
                  {t.booking.formTitle}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {t.booking.formSubtitle}
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-neutral-700 bg-neutral-100 px-3 py-1.5 rounded border border-neutral-200">
                <Clock className="w-4 h-4 text-garage-blue" />
                <span>{t.booking.confirmBadge}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Row 1: Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    {t.booking.nameLabel} <span className="text-garage-blue">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: null });
                    }}
                    placeholder={t.booking.namePlaceholder}
                    className={`w-full px-4 py-3 rounded bg-neutral-50 border ${
                      errors.fullName ? 'border-garage-red ring-1 ring-garage-red' : 'border-neutral-300'
                    } text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all`}
                  />
                  {errors.fullName && <p className="text-garage-red text-xs mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    {t.booking.phoneLabel} <span className="text-garage-blue">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: null });
                    }}
                    placeholder={t.booking.phonePlaceholder}
                    className={`w-full px-4 py-3 rounded bg-neutral-50 border ${
                      errors.phone ? 'border-garage-red ring-1 ring-garage-red' : 'border-neutral-300'
                    } text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all`}
                  />
                  {errors.phone && <p className="text-garage-red text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* Row 2: Vehicle Make & Model & Year */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    {t.booking.makeLabel} <span className="text-garage-blue">*</span>
                  </label>
                  <select
                    value={formData.vehicleMake}
                    onChange={(e) => {
                      setFormData({ ...formData, vehicleMake: e.target.value });
                      if (errors.vehicleMake) setErrors({ ...errors, vehicleMake: null });
                    }}
                    className={`w-full px-4 py-3 rounded bg-neutral-50 border ${
                      errors.vehicleMake ? 'border-garage-red ring-1 ring-garage-red' : 'border-neutral-300'
                    } text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all`}
                  >
                    <option value="">{t.booking.selectBrand}</option>
                    {VEHICLE_MAKES.map((make) => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                  {errors.vehicleMake && <p className="text-garage-red text-xs mt-1">{errors.vehicleMake}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    {t.booking.modelLabel} <span className="text-garage-blue">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.vehicleModel}
                    onChange={(e) => {
                      setFormData({ ...formData, vehicleModel: e.target.value });
                      if (errors.vehicleModel) setErrors({ ...errors, vehicleModel: null });
                    }}
                    placeholder={t.booking.modelPlaceholder}
                    className={`w-full px-4 py-3 rounded bg-neutral-50 border ${
                      errors.vehicleModel ? 'border-garage-red ring-1 ring-garage-red' : 'border-neutral-300'
                    } text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all`}
                  />
                  {errors.vehicleModel && <p className="text-garage-red text-xs mt-1">{errors.vehicleModel}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    {t.booking.yearLabel}
                  </label>
                  <input
                    type="text"
                    value={formData.vehicleYear}
                    onChange={(e) => setFormData({ ...formData, vehicleYear: e.target.value })}
                    placeholder={t.booking.yearPlaceholder}
                    className="w-full px-4 py-3 rounded bg-neutral-50 border border-neutral-300 text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all"
                  />
                </div>
              </div>

              {formData.vehicleMake === 'Other Make' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    {t.booking.customMakeLabel} <span className="text-garage-blue">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.customMake}
                    onChange={(e) => setFormData({ ...formData, customMake: e.target.value })}
                    placeholder={t.booking.customMakePlaceholder}
                    className="w-full px-4 py-3 rounded bg-neutral-50 border border-neutral-300 text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all"
                  />
                </div>
              )}

              {/* Row 3: Service Required */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  {t.booking.serviceLabel} <span className="text-garage-blue">*</span>
                </label>
                <select
                  value={formData.serviceRequired}
                  onChange={(e) => {
                    setFormData({ ...formData, serviceRequired: e.target.value });
                    if (errors.serviceRequired) setErrors({ ...errors, serviceRequired: null });
                  }}
                  className={`w-full px-4 py-3 rounded bg-neutral-50 border ${
                    errors.serviceRequired ? 'border-garage-red ring-1 ring-garage-red' : 'border-neutral-300'
                  } text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all`}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                  <option value="General Diagnostics & Troubleshooting">General Diagnostics & Troubleshooting</option>
                  <option value="Unsure / Need Mechanic Consultation">Unsure / Need Mechanic Consultation</option>
                </select>
                {errors.serviceRequired && <p className="text-garage-red text-xs mt-1">{errors.serviceRequired}</p>}
              </div>

              {/* Row 4: Preferred Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    {t.booking.dateLabel} <span className="text-garage-blue">*</span>
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.preferredDate}
                    onChange={(e) => {
                      setFormData({ ...formData, preferredDate: e.target.value });
                      if (errors.preferredDate) setErrors({ ...errors, preferredDate: null });
                    }}
                    className={`w-full px-4 py-3 rounded bg-neutral-50 border ${
                      errors.preferredDate ? 'border-garage-red ring-1 ring-garage-red' : 'border-neutral-300'
                    } text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all`}
                  />
                  {errors.preferredDate && <p className="text-garage-red text-xs mt-1">{errors.preferredDate}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    {t.booking.timeLabel}
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-3 rounded bg-neutral-50 border border-neutral-300 text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all"
                  >
                    {t.booking.timeOptions.map((opt, i) => (
                      <option key={i} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 5: Additional Information */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  {t.booking.notesLabel}
                </label>
                <textarea
                  rows={3}
                  value={formData.additionalInfo}
                  onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                  placeholder={t.booking.notesPlaceholder}
                  className="w-full px-4 py-3 rounded bg-neutral-50 border border-neutral-300 text-garage-charcoal text-sm focus:outline-none focus:bg-white focus:border-garage-blue transition-all"
                />
              </div>

              {/* Action Buttons: WhatsApp Direct + Standard Submit */}
              <div className="pt-3 space-y-3">
                <button
                  type="button"
                  onClick={handleDirectWhatsAppBook}
                  className="w-full py-4 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold italic text-lg uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>{t.booking.btnWhatsApp}</span>
                </button>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-neutral-200"></div>
                  <span className="flex-shrink mx-4 text-xs font-semibold text-neutral-400 uppercase">{t.booking.orOnline}</span>
                  <div className="flex-grow border-t border-neutral-200"></div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded bg-garage-red hover:bg-garage-redDark text-white font-heading font-bold italic text-base uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>{t.booking.submitting}</span>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>{t.booking.btnSubmit}</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-neutral-500 text-center pt-1">
                {t.booking.disclaimer}
              </p>

            </form>
          </div>

          {/* Contact Details, Hours & Google Map (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="bg-garage-charcoal rounded p-7 text-white border border-garage-border space-y-6">
              <div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-garage-blue">
                  {t.booking.contactCardTag}
                </span>
                <h3 className="font-heading font-bold italic text-3xl text-white mt-1 uppercase tracking-wide">
                  {t.booking.contactCardTitle}
                </h3>
                <p className="text-xs text-garage-silver mt-1">
                  {t.booking.contactCardDesc}
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {/* Telephone */}
                <a
                  href={`tel:${GARAGE_INFO.phoneRaw}`}
                  className="flex items-start gap-4 p-4 rounded bg-garage-surface border border-garage-border hover:border-garage-blue transition-colors group"
                >
                  <div className="p-3 rounded bg-garage-blue/10 text-garage-blue group-hover:bg-garage-blue group-hover:text-white transition-colors flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase text-garage-muted tracking-wider">{t.booking.directPhone}</span>
                    <span className="block font-heading font-bold italic text-2xl text-white group-hover:text-garage-blue transition-colors">
                      {GARAGE_INFO.phone}
                    </span>
                    <span className="block text-[11px] text-emerald-400">{t.booking.clickToCall}</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={GARAGE_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded bg-emerald-950/40 border border-emerald-800/40 hover:border-emerald-500 transition-colors group"
                >
                  <div className="p-3 rounded bg-emerald-900/50 text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors flex-shrink-0">
                    <MessageSquare className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase text-emerald-400 tracking-wider">{t.booking.officialWhatsApp}</span>
                    <span className="block font-heading font-bold italic text-2xl text-white">
                      {GARAGE_INFO.phone}
                    </span>
                    <span className="block text-[11px] text-emerald-300/80">{t.booking.clickToWhatsApp}</span>
                  </div>
                </a>

                {/* Email Contact */}
                <a
                  href={`mailto:${GARAGE_INFO.email}`}
                  className="flex items-start gap-4 p-4 rounded bg-garage-surface border border-garage-border hover:border-garage-blue transition-colors group"
                >
                  <div className="p-3 rounded bg-garage-dark text-garage-blue group-hover:bg-garage-blue group-hover:text-white transition-colors flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="block text-xs font-semibold uppercase text-garage-muted tracking-wider">
                      {language === 'am' ? 'ኢሜይል' : 'Email Address'}
                    </span>
                    <span className="block font-heading font-bold italic text-base sm:text-lg text-white group-hover:text-garage-blue transition-colors truncate">
                      {GARAGE_INFO.email}
                    </span>
                    <span className="block text-[11px] text-garage-silver">
                      {language === 'am' ? 'ኢሜይል ለመላክ ይጫኑ' : 'Click to send email'}
                    </span>
                  </div>
                </a>

                {/* Location / Address */}
                <a
                  href={GARAGE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded bg-garage-surface border border-garage-border hover:border-garage-blue transition-colors group"
                >
                  <div className="p-3 rounded bg-garage-dark text-garage-blue flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase text-garage-muted tracking-wider">{t.booking.workshopLocation}</span>
                    <span className="block font-heading font-bold italic text-lg text-white group-hover:text-garage-blue">
                      {GARAGE_INFO.fullAddress}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-garage-blue mt-1 font-medium">
                      <span>{t.booking.openGoogleMaps}</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-white rounded p-7 border border-neutral-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded bg-garage-charcoal text-white">
                  <Clock className="w-5 h-5 text-garage-blue" />
                </div>
                <div>
                  <h3 className="font-heading font-bold italic text-xl text-garage-charcoal uppercase tracking-wider">
                    {t.booking.businessHoursTitle}
                  </h3>
                  <p className="text-xs text-neutral-500">{t.booking.businessHoursSub}</p>
                </div>
              </div>

              <div className="p-4 rounded bg-neutral-50 border border-neutral-200 text-center mb-3">
                <span className="block text-xs uppercase tracking-wider text-neutral-500 font-semibold mb-1">
                  {t.booking.operatingSchedule}
                </span>
                <span className="block font-heading font-bold italic text-2xl text-garage-charcoal">
                  {GARAGE_INFO.openingHoursDisplay}
                </span>
              </div>

              <p className="text-xs text-neutral-600 leading-relaxed text-center">
                {t.booking.scheduleDesc}
              </p>
            </div>

            {/* Google Maps Embed & Direct Navigation Button */}
            <div className="bg-garage-charcoal rounded overflow-hidden border border-garage-border">
              <div className="p-4 bg-garage-surface border-b border-garage-border flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <MapPin className="w-4 h-4 text-garage-blue" />
                  <span>{GARAGE_INFO.name} — {GARAGE_INFO.fullAddress}</span>
                </div>
                <a
                  href={GARAGE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-garage-silver hover:text-garage-blue flex items-center gap-1 underline"
                >
                  <span>Open Full Map</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              
              <div className="relative h-64 w-full bg-neutral-900">
                <iframe
                  title="Tadesse Asfaw Getahun Garage Google Maps Location in Kebele 15, Gondar, Ethiopia"
                  src={GARAGE_INFO.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full filter contrast-105"
                ></iframe>
              </div>

              <div className="p-4 bg-garage-surface border-t border-garage-border">
                <a
                  href={GARAGE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded bg-garage-dark hover:bg-garage-charcoal text-white text-xs font-semibold tracking-wide border border-garage-border hover:border-garage-blue flex items-center justify-center gap-2 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-garage-blue" />
                  <span>{t.booking.getDirections}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-garage-silver" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Booking Confirmation Modal */}
      {bookingConfirmed && confirmedData && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white rounded p-6 sm:p-8 border border-neutral-200 animate-fade-in relative">
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3 border border-amber-200">
                <Clock className="w-8 h-8 text-garage-blue" />
              </div>
              <h3 className="font-heading font-bold italic text-3xl text-garage-charcoal uppercase tracking-wide">
                {t.booking.modalTitle}
              </h3>
              <p className="text-xs text-neutral-600 mt-1">
                {t.booking.modalSubtitle}
              </p>
            </div>

            <div className="bg-neutral-50 rounded p-5 border border-neutral-200 text-xs sm:text-sm space-y-2.5 mb-6">
              <div className="flex justify-between border-b border-neutral-200 pb-2">
                <span className="text-neutral-500 font-medium">{t.booking.refCode}</span>
                <span className="font-mono font-bold text-garage-charcoal">{confirmedData.referenceId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-medium">{t.booking.modalCustomer}</span>
                <span className="font-semibold text-garage-charcoal">{confirmedData.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-medium">{t.booking.modalPhone}</span>
                <span className="font-semibold text-garage-charcoal">{confirmedData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-medium">{t.booking.modalVehicle}</span>
                <span className="font-semibold text-garage-charcoal">{confirmedData.finalMake} {confirmedData.vehicleModel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-medium">{t.booking.modalService}</span>
                <span className="font-bold text-garage-blue">{confirmedData.serviceRequired}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-medium">{t.booking.modalDateTime}</span>
                <span className="font-semibold text-garage-charcoal">{confirmedData.preferredDate} ({confirmedData.preferredTime})</span>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-2 text-xs">
                <span className="text-neutral-500 font-medium">{t.booking.modalStatus}</span>
                <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  {t.booking.pendingStatus}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={generateWhatsAppUrl(confirmedData)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold italic text-base uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t.booking.btnConfirmWhatsApp}</span>
              </a>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex-1 py-2.5 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? t.booking.copied : t.booking.copySummary}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setBookingConfirmed(false)}
                  className="flex-1 py-2.5 rounded bg-garage-charcoal text-white hover:bg-garage-dark text-xs font-semibold transition-colors"
                >
                  {t.booking.done}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
