export function getTodayString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getNameError(name) {
  const trimmedName = name.trim();

  if (trimmedName === '') {
    return 'Please enter your full name.';
  }

  if (trimmedName.length < 2) {
    return 'Please enter at least 2 characters.';
  }

  return '';
}

export function getEmailError(email) {
  const trimmedEmail = email.trim();
  const invalidMessage = 'Please enter an email like name@example.com.';

  if (trimmedEmail === '') {
    return 'Please enter your email address.';
  }

  const parts = trimmedEmail.split('@');

  if (parts.length !== 2 || parts[0] === '' || /\s/.test(trimmedEmail)) {
    return invalidMessage;
  }

  const domainParts = parts[1].split('.');

  if (domainParts.length < 2 || domainParts.some((part) => part === '')) {
    return invalidMessage;
  }

  return '';
}

export function getPhoneError(phone) {
  const trimmedPhone = phone.trim();
  const phonePattern = /^\+?[\d\s()-]+$/;
  const digitCount = trimmedPhone.replace(/\D/g, '').length;

  if (trimmedPhone === '') {
    return '';
  }

  if (!phonePattern.test(trimmedPhone) || digitCount < 7 || digitCount > 15) {
    return 'Please enter a phone number with 7 to 15 digits, like +1 202-555-0188.';
  }

  return '';
}

export function getPartySizeError(partySize) {
  const trimmedPartySize = partySize.trim();

  if (trimmedPartySize === '') {
    return 'Please enter the number of guests.';
  }

  if (!/^\d+$/.test(trimmedPartySize)) {
    return 'Please enter a whole number, like 4.';
  }

  const number = Number(trimmedPartySize);
  if (number < 1 || number > 20) {
    return 'We can seat 1 to 20 guests per reservation.';
  }

  return '';
}

export function getDateError(date) {
  if (date === '') {
    return 'Please choose a date.';
  }

  if (date < getTodayString()) {
    return 'Please choose today or a later date.';
  }

  return '';
}

export function getTimeError(time) {
  if (time === '') {
    return 'Please choose a time.';
  }

  return '';
}