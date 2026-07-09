import { CheckCircle2 } from 'lucide-react';
import Button from '@/components/common/Button.jsx';
import FormField from '@/components/common/FormField.jsx';
import { useApp } from '@/context/useApp.js';
import { useForm } from '@/hooks/useForm.js';
import { submitAppointment } from '@/services/appointmentService.js';
import { validateAppointment } from '@/utils/validators.js';

const slots = ['6:30 AM - 8:30 AM', '8:30 AM - 10:30 AM', '12:00 PM - 2:00 PM', '5:00 PM - 7:00 PM'];

export default function AppointmentForm() {
  const { labData, appointmentDraft } = useApp();
  const form = useForm(
    {
      name: '',
      phone: '',
      city: '',
      service: appointmentDraft.service,
      package: appointmentDraft.package,
      date: '',
      slot: slots[0],
      notes: '',
      consent: false
    },
    validateAppointment
  );

  const submit = async (event) => {
    event.preventDefault();
    await form.handleSubmit(submitAppointment);
  };

  if (form.status === 'success') {
    return (
      <div className="rounded-agency border border-teal-100 bg-white p-8 text-center shadow-card">
        <CheckCircle2 className="mx-auto text-teal-700" size={44} aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-extrabold">Request received</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted">
          Our care desk will call shortly to confirm the collector, fasting requirements, and payment preference.
        </p>
        <Button className="mt-6" variant="secondary" onClick={() => form.setStatus('idle')}>
          Book Another Slot
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-agency border border-teal-100 bg-white p-6 shadow-card md:p-8" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Patient name" error={form.errors.name}>
          <input className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.name} onChange={(e) => form.updateField('name', e.target.value)} />
        </FormField>
        <FormField label="Mobile number" error={form.errors.phone}>
          <input className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.phone} onChange={(e) => form.updateField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" />
        </FormField>
        <FormField label="Locality / city" error={form.errors.city}>
          <input className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.city} onChange={(e) => form.updateField('city', e.target.value)} />
        </FormField>
        <FormField label="Service">
          <select className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.service} onChange={(e) => form.updateField('service', e.target.value)}>
            {labData.services.map((service) => <option key={service.id}>{service.title}</option>)}
          </select>
        </FormField>
        <FormField label="Health package">
          <select className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.package} onChange={(e) => form.updateField('package', e.target.value)}>
            {labData.packages.map((plan) => <option key={plan.name}>{plan.name}</option>)}
          </select>
        </FormField>
        <FormField label="Preferred date" error={form.errors.date}>
          <input type="date" className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.date} onChange={(e) => form.updateField('date', e.target.value)} />
        </FormField>
        <FormField label="Time slot" error={form.errors.slot}>
          <select className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.slot} onChange={(e) => form.updateField('slot', e.target.value)}>
            {slots.map((slot) => <option key={slot}>{slot}</option>)}
          </select>
        </FormField>
        <FormField label="Notes for care team">
          <textarea className="focus-ring min-h-28 w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.notes} onChange={(e) => form.updateField('notes', e.target.value)} />
        </FormField>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm font-semibold text-muted">
        <input type="checkbox" className="mt-1 h-4 w-4 accent-teal-700" checked={form.values.consent} onChange={(e) => form.updateField('consent', e.target.checked)} />
        I consent to be contacted by Aarogya Diagnostics for this booking and related preparation instructions.
      </label>
      {form.errors.consent ? <p className="mt-2 text-sm font-semibold text-coral">{form.errors.consent}</p> : null}
      <Button type="submit" className="mt-6 w-full md:w-auto" disabled={form.status === 'submitting'}>
        {form.status === 'submitting' ? 'Submitting Request' : 'Confirm Booking Request'}
      </Button>
    </form>
  );
}
