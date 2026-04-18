// Login page used to mock authentication for employee and admin dashboard entry points.
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserRound } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { login, selectCurrentRole, selectIsAuthenticated } from '@/features/auth/authSlice';
import { adminUser } from '@/constants/adminUser';
import { employees } from '@/constants/mockData/employees';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const roleOptions = [
  { value: 'employee', label: 'Employee', icon: UserRound },
  { value: 'admin', label: 'Admin', icon: ShieldCheck },
];

const credentialHelper = {
  employee: { email: employees[0].email, password: employees[0].password },
  admin: { email: adminUser.email, password: adminUser.password },
};

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const role = useSelector(selectCurrentRole);
  const [formValues, setFormValues] = useState({
    role: 'employee',
    email: credentialHelper.employee.email,
    password: credentialHelper.employee.password,
  });
  const [error, setError] = useState('');
  const scope = useRef(null);

  useGSAP(() => {
    gsap.from('[data-login-card]', { opacity: 0, y: 22, duration: 0.6, ease: 'power2.out' });
  }, { scope });

  useEffect(() => {
    if (isAuthenticated) {
      navigate(role === 'admin' ? '/admin' : '/employee', { replace: true });
    }
  }, [isAuthenticated, navigate, role]);

  const handleRoleChange = (nextRole) => {
    setFormValues({
      role: nextRole,
      email: credentialHelper[nextRole].email,
      password: credentialHelper[nextRole].password,
    });
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const isValid =
      (formValues.role === 'admin' && formValues.email === adminUser.email && formValues.password === adminUser.password) ||
      (formValues.role === 'employee' &&
        employees.some((employee) => employee.email === formValues.email && employee.password === formValues.password));

    if (!isValid) {
      setError('Invalid mock credentials for the selected role.');
      return;
    }

    dispatch(login(formValues));
  };

  return (
    <div ref={scope} className="flex min-h-screen items-center justify-center px-4 py-10">
      <div data-login-card className="grid w-full max-w-6xl overflow-hidden rounded-[32px] border bg-white shadow-panel lg:grid-cols-[1.1fr,0.9fr]">
        <section className="bg-hero-grid p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.24em] text-primary">Proof-of-work client pitch</p>
          <h1 className="mt-4 max-w-xl font-display text-5xl font-extrabold leading-tight text-slate-950">
            Enterprise HR visibility for attendance, leave, and workforce control.
          </h1>
          <p className="mt-4 max-w-lg text-base text-slate-600">
            Structured dashboards for employees and admins, with session-persisted interactions and data-dense views designed for a modern HR team.
          </p>
        </section>
        <section className="flex items-center p-8 md:p-12">
          <form className="w-full space-y-6" onSubmit={handleSubmit}>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted">Login</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950">Access dashboard</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {roleOptions.map((option) => {
                const Icon = option.icon;
                const isActive = formValues.role === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleRoleChange(option.value)}
                    className={`rounded-3xl border p-4 text-left transition ${isActive ? 'border-primary bg-primary text-white' : 'bg-slate-50 text-slate-800'}`}
                  >
                    <Icon className="h-5 w-5" />
                    <p className="mt-3 font-semibold">{option.label}</p>
                    <p className={`mt-1 text-sm ${isActive ? 'text-white/75' : 'text-muted'}`}>
                      {option.value === 'admin' ? 'Full HR control panel access' : 'Self-service attendance and leaves'}
                    </p>
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Role selector</label>
              <Select value={formValues.role} onValueChange={handleRoleChange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="employee">Employee</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Email</label>
              <Input value={formValues.email} onChange={(event) => setFormValues((current) => ({ ...current, email: event.target.value }))} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-800">Password</label>
              <Input type="password" value={formValues.password} onChange={(event) => setFormValues((current) => ({ ...current, password: event.target.value }))} />
            </div>
            {error ? <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p> : null}
            <div className="space-y-3">
              <Button type="submit" className="w-full justify-center">Sign in</Button>
              <p className="rounded-2xl border bg-slate-50 px-4 py-3 text-sm text-muted">
                Demo credentials: <span className="font-medium text-slate-900">{credentialHelper[formValues.role].email}</span> /{' '}
                <span className="font-medium text-slate-900">{credentialHelper[formValues.role].password}</span>
              </p>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default LoginPage;
