// Admin settings page showing profile preferences and local department configuration toggles.
import { useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Settings2 } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { departments } from '@/constants/departments';
import { selectCurrentUser } from '@/features/auth/authSlice';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import PageHeader from '@/components/ui/PageHeader';

const SettingsPage = () => {
  const currentUser = useSelector(selectCurrentUser);
  const [profile, setProfile] = useState({
    name: currentUser?.name ?? '',
    email: currentUser?.email ?? '',
    alerts: true,
    digest: false,
  });
  const scope = useRef(null);

  useGSAP(() => {
    gsap.from(scope.current, { opacity: 0, y: 16, duration: 0.45, ease: 'power2.out' });
  }, { scope });

  return (
    <div ref={scope} className="space-y-6">
      <PageHeader title="Settings" subtitle="Local admin preferences and department visibility controls." />
      <div className="grid gap-6 xl:grid-cols-[1fr,0.95fr]">
        <section className="panel p-6">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.22em] text-muted">Profile</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">Admin preferences</h2>
          </div>
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Full name</label>
              <Input value={profile.name} onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Email</label>
              <Input value={profile.email} onChange={(event) => setProfile((current) => ({ ...current, email: event.target.value }))} />
            </div>
            <div className="flex items-center justify-between rounded-2xl border bg-slate-50 px-4 py-3">
              <div>
                <p className="font-medium text-slate-900">Instant alerts</p>
                <p className="text-sm text-muted">Notify me about pending leave requests.</p>
              </div>
              <Switch checked={profile.alerts} onCheckedChange={(value) => setProfile((current) => ({ ...current, alerts: value }))} />
            </div>
            <div className="flex items-center justify-between rounded-2xl border bg-slate-50 px-4 py-3">
              <div>
                <p className="font-medium text-slate-900">Daily digest</p>
                <p className="text-sm text-muted">Receive a daily workforce summary snapshot.</p>
              </div>
              <Switch checked={profile.digest} onCheckedChange={(value) => setProfile((current) => ({ ...current, digest: value }))} />
            </div>
            <Button>Save local preferences</Button>
          </div>
        </section>
        <section className="panel p-6">
          <div className="mb-6 flex items-start gap-3">
            <div className="rounded-2xl bg-primary/10 p-3 text-primary">
              <Settings2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted">Departments</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">Visibility map</h2>
            </div>
          </div>
          <div className="space-y-3">
            {departments.map((department) => (
              <div key={department} className="flex items-center justify-between rounded-2xl border bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-medium text-slate-900">{department}</p>
                  <p className="text-sm text-muted">Shown in filters, analytics, and employee metadata.</p>
                </div>
                <Switch defaultChecked />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
