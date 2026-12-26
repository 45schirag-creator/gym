import React from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Landmark,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';

function getAmenityIcon(label) {
  const s = label.toLowerCase();
  if (s.includes('wi-fi') || s.includes('wifi')) return Wifi;
  if (s.includes('pay') || s.includes('nfc')) return Smartphone;
  if (s.includes('sanit')) return ShieldCheck;
  return CheckCircle2;
}

export default function LocationSection({ data }) {
  const waUrl = buildWhatsAppUrl(
    data.whatsappNumber,
    `Hi ${data.gymName} Alwar, I'm planning to visit your Kala Kuan studio. Could you please share directions / best time to drop in?`
  );

  return (
    <section
      id="location"
      className="py-16 sm:py-24 px-4 sm:px-6 border-b border-[#242429]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-2 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              Find Us In Alwar
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F5F5F3]">
              Location &amp; Amenities
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-sm">
            Easy to reach in Kala Kuan Housing Board, right next to Dr. Shailendra Sharma’s clinic.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Embedded Map */}
          <div className="lg:col-span-7 bg-[#141417] border border-[#242429] rounded-lg overflow-hidden min-h-[340px] flex flex-col">
            <iframe
              title={`${data.gymName} Google Maps Location`}
              src={data.googleMapsEmbedUrl}
              className="w-full flex-1 min-h-[320px] border-0 grayscale-[35%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="px-4 py-3 bg-[#141417] border-t border-[#242429] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[#9CA3AF]">
                Plus Code: <strong className="text-[#F5F5F3]">{data.plusCode}</strong>
              </span>
              <a
                href={data.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#E5A93B] hover:underline"
              >
                Open Full Map &amp; Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Details Card */}
          <div className="lg:col-span-5 bg-[#141417] border border-[#242429] rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* Address */}
              <div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F5F5F3] mb-2">
                  Address
                </h3>
                <p className="text-sm text-[#F5F5F3]/90 leading-relaxed flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                  <span>{data.address}</span>
                </p>
                {data.streetLandmark && (
                  <p className="text-xs text-[#9CA3AF] mt-2 pl-6 leading-relaxed">
                    {data.streetLandmark}
                  </p>
                )}
              </div>

              {/* Landmarks */}
              {data.nearbyLandmarks && data.nearbyLandmarks.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2.5 flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5 text-[#E5A93B]" />
                    Nearby Landmarks
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#D1D5DB]">
                    {data.nearbyLandmarks.map((lm, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-[#E5A93B] shrink-0" />
                        <span>{lm}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verified Amenities */}
              {data.amenities && data.amenities.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2.5">
                    Amenities &amp; Payments
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {data.amenities.map((amenity, idx) => {
                      const Icon = getAmenityIcon(amenity);
                      return (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded bg-[#0B0B0D] border border-[#242429] text-[#F5F5F3]/90"
                        >
                          <Icon className="w-3.5 h-3.5 text-[#E5A93B]" />
                          {amenity}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <a
                href={data.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 bg-[#E5A93B] hover:bg-[#F0B84F] text-[#0B0B0D] font-bold text-sm px-4 py-3 rounded-lg transition-colors"
              >
                <Navigation className="w-4 h-4" />
                Get Directions on Google Maps
              </a>
              <a
                href={buildTelUrl(data.whatsappNumber)}
                className="inline-flex items-center justify-center gap-2 bg-[#0B0B0D] hover:bg-[#1B1B20] border border-[#242429] hover:border-[#E5A93B] text-[#F5F5F3] font-semibold text-xs px-3 py-3 rounded-lg transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E5A93B]" />
                Call Now
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0B0B0D] hover:bg-[#1B1B20] border border-[#242429] hover:border-[#E5A93B] text-[#F5F5F3] font-semibold text-xs px-3 py-3 rounded-lg transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#E5A93B]" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
