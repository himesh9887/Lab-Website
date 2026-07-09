const phonePattern = /^[6-9]\d{9}$/;

export function validateAppointment(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = 'Please enter the patient name.';
  if (!phonePattern.test(values.phone || '')) errors.phone = 'Enter a valid 10 digit Indian mobile number.';
  if (!values.city?.trim()) errors.city = 'Please enter your locality or city.';
  if (!values.date) errors.date = 'Choose a preferred date.';
  if (!values.slot) errors.slot = 'Select a convenient time slot.';
  if (!values.consent) errors.consent = 'Consent is required to process your booking request.';
  return errors;
}

export function validateContact(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = 'Your name helps our care team respond personally.';
  if (!phonePattern.test(values.phone || '')) errors.phone = 'Enter a valid Indian mobile number.';
  if (!values.message?.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share at least 10 characters so we understand your request.';
  }
  return errors;
}
