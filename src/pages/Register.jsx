import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AuthCard from '../components/AuthCard.jsx';
import Button from '../components/Button.jsx';
import { useAuth } from '../state/AuthContext.jsx';

export default function Register() {
  const { register: field, handleSubmit, formState: { isSubmitting } } = useForm();
  const { register } = useAuth();
  const navigate = useNavigate();
  async function submit(values) {
    await register(values);
    navigate('/');
  }
  return (
    <AuthCard title="Create account">
      <form className="space-y-4" onSubmit={handleSubmit(submit)}>
        <input className="w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" placeholder="Name" {...field('name', { required: true })} />
        <input className="w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" placeholder="Email" type="email" {...field('email', { required: true })} />
        <input className="w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" placeholder="Emergency contact" {...field('emergencyContact')} />
        <input className="w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" placeholder="Password" type="password" {...field('password', { required: true })} />
        <Button className="w-full" disabled={isSubmitting}>Register</Button>
      </form>
      <Link className="mt-4 block text-sm text-slate-500" to="/login">Already have an account</Link>
    </AuthCard>
  );
}
