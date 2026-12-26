export function buildWhatsAppUrl(phoneNumber, message) {
  const cleanNumber = String(phoneNumber || '').replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export function buildTelUrl(phoneNumber) {
  const cleanNumber = String(phoneNumber || '').replace(/[^\d+]/g, '');
  return `tel:${cleanNumber.startsWith('+') ? cleanNumber : `+${cleanNumber}`}`;
}

export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export function calcPerDayCost(price, durationDays) {
  const days = Math.max(1, Number(durationDays) || 30);
  return Math.round(Number(price || 0) / days);
}

/**
 * Computes real-time open/closed status for Bliss Gym in IST (Asia/Kolkata):
 * Mon–Sat: 5:00 AM – 11:00 AM & 3:00 PM – 10:00 PM | Sunday: Closed
 */
export function getGymLiveStatus(nowDate = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(nowDate);

  const weekday = parts.find((p) => p.type === 'weekday')?.value || 'Mon';
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value || 0);
  const hour = hourRaw === 24 ? 0 : hourRaw;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value || 0);
  const totalMinutes = hour * 60 + minute;

  // Sunday = Closed
  if (weekday === 'Sun') {
    return {
      isOpen: false,
      label: 'Closed Today (Sunday)',
      detail: 'Opens Mon at 5:00 AM',
    };
  }

  const morningStart = 5 * 60; // 5:00 AM
  const morningEnd = 11 * 60; // 11:00 AM
  const eveningStart = 15 * 60; // 3:00 PM
  const eveningEnd = 22 * 60; // 10:00 PM

  if (totalMinutes >= morningStart && totalMinutes < morningEnd) {
    return {
      isOpen: true,
      label: 'Open Now',
      detail: 'Morning Session • Closes 11:00 AM',
    };
  }

  if (totalMinutes >= eveningStart && totalMinutes < eveningEnd) {
    return {
      isOpen: true,
      label: 'Open Now',
      detail: 'Evening Session • Closes 10:00 PM',
    };
  }

  if (totalMinutes < morningStart) {
    return {
      isOpen: false,
      label: 'Closed Right Now',
      detail: 'Opens Today at 5:00 AM',
    };
  }

  if (totalMinutes >= morningEnd && totalMinutes < eveningStart) {
    return {
      isOpen: false,
      label: 'Afternoon Break',
      detail: 'Reopens Today at 3:00 PM',
    };
  }

  // After 10:00 PM
  const nextDayLabel = weekday === 'Sat' ? 'Mon at 5:00 AM' : 'Tomorrow at 5:00 AM';
  return {
    isOpen: false,
    label: 'Closed for Today',
    detail: `Opens ${nextDayLabel}`,
  };
}
