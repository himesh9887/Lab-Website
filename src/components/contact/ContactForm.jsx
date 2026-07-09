import { CheckCircle2 } from 'lucide-react';
import Button from '@/components/common/Button.jsx';
import FormField from '@/components/common/FormField.jsx';
import { useForm } from '@/hooks/useForm.js';
import { validateContact } from '@/utils/validators.js';

export default function ContactForm() {
  const form = useForm({ name: '', phone: '', topic: 'Report support', message: '' }, validateContact);

  const submit = async (event) => {
    event.preventDefault();
    await form.handleSubmit(async () => {
      await new Promise((resolve) => window.setTimeout(resolve, 350));
      return true;
    });
  };

  if (form.status === 'success') {
    return (
      <div className="rounded-agency border border-teal-100 bg-white p-8 text-center shadow-card">
        <CheckCircle2 className="mx-auto text-teal-700" size={42} />
        <h2 className="mt-4 text-2xl font-extrabold">Message sent</h2>
        <p className="mt-2 text-sm text-muted">Our care desk will respond during working hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-agency border border-teal-100 bg-white p-6 shadow-card" noValidate>
      <div className="grid gap-5">
        <FormField label="Name" error={form.errors.name}>
          <input className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.name} onChange={(e) => form.updateField('name', e.target.value)} />
        </FormField>
        <FormField label="Mobile number" error={form.errors.phone}>
          <input className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.phone} onChange={(e) => form.updateField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))} inputMode="numeric" />
        </FormField>
        <FormField label="Topic">
          <select className="focus-ring w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.topic} onChange={(e) => form.updateField('topic', e.target.value)}>
            <option>Report support</option>
            <option>Home collection</option>
            <option>Corporate wellness</option>
            <option>Doctor partnership</option>
          </select>
        </FormField>
        <FormField label="Message" error={form.errors.message}>
          <textarea className="focus-ring min-h-32 w-full rounded-agency border border-teal-100 px-4 py-3" value={form.values.message} onChange={(e) => form.updateField('message', e.target.value)} />
        </FormField>
      </div>
      <Button type="submit" className="mt-6 w-full" disabled={form.status === 'submitting'}>
        {form.status === 'submitting' ? 'Sending' : 'Send Message'}
      </Button>
    </form>
  );
}
