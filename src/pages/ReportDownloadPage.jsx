import { useForm } from 'react-hook-form';
import { Download, LockKeyhole, ShieldCheck } from 'lucide-react';
import Button from '@/components/common/Button.jsx';
import Card from '@/components/common/Card.jsx';
import SectionHeader from '@/components/common/SectionHeader.jsx';
import Seo from '@/seo/Seo.jsx';

export default function ReportDownloadPage() {
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful } } = useForm({ defaultValues: { uhid: '', phone: '', dob: '' } });
  const submit = () => undefined;

  return (
    <>
      <Seo title="Report Download" description="Request secure diagnostic report download links." />
      <section className="section bg-mist">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeader eyebrow="Reports" title="Secure digital report access." description="Use your UHID and registered mobile number to request a verified report link. OTP delivery can be connected when the backend is added." />
            <div className="mt-6 grid gap-4">
              {[['Encrypted link delivery', LockKeyhole], ['Identity matched with UHID', ShieldCheck], ['PDF-ready report archive', Download]].map(([text, Icon]) => <Card key={text} className="flex items-center gap-4"><Icon className="text-teal-700" size={24} /><span className="font-bold">{text}</span></Card>)}
            </div>
          </div>
          <form onSubmit={handleSubmit(submit)} className="rounded-agency border border-teal-100 bg-white p-6 shadow-card md:p-8" noValidate>
            <label className="block text-sm font-bold text-ink">UHID / Booking ID</label>
            <input className="field-control mt-2" {...register('uhid', { required: 'Enter your UHID or booking ID.' })} placeholder="ADP-2026-1048" />
            {errors.uhid ? <p className="mt-2 text-sm font-semibold text-coral">{errors.uhid.message}</p> : null}
            <label className="mt-5 block text-sm font-bold text-ink">Registered mobile number</label>
            <input className="field-control mt-2" inputMode="numeric" {...register('phone', { required: 'Enter the registered mobile number.', pattern: { value: /^[0-9]{10}$/, message: 'Enter a valid 10 digit mobile number.' } })} placeholder="9876543210" />
            {errors.phone ? <p className="mt-2 text-sm font-semibold text-coral">{errors.phone.message}</p> : null}
            <label className="mt-5 block text-sm font-bold text-ink">Date of birth</label>
            <input type="date" className="field-control mt-2" {...register('dob', { required: 'Select patient date of birth.' })} />
            {errors.dob ? <p className="mt-2 text-sm font-semibold text-coral">{errors.dob.message}</p> : null}
            {isSubmitSuccessful ? <p className="mt-5 rounded-agency bg-teal-50 p-4 text-sm font-bold text-teal-900">Report request validated. Backend integration can now send a secure link.</p> : null}
            <Button type="submit" className="mt-6 w-full">Request Report Link</Button>
          </form>
        </div>
      </section>
    </>
  );
}
