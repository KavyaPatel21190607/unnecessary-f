import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import AuthCard from '../components/AuthCard.jsx';
import Button from '../components/Button.jsx';
import { useAuth } from '../state/AuthContext.jsx';

export default function Login() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  async function submit(values) {
    await login(values);
    navigate('/');
  }
  return (
    <AuthCard title="Welcome back">
      <form className="space-y-4" onSubmit={handleSubmit(submit)}>
        <input className="w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" placeholder="Email" type="email" {...register('email', { required: true })} />
        <input className="w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" placeholder="Password" type="password" {...register('password', { required: true })} />
        {errors.email || errors.password ? <p className="text-sm text-rose-600">Email and password are required.</p> : null}
        <Button className="w-full" disabled={isSubmitting}>Login</Button>
      </form>
      <div className="mt-4 flex justify-between text-sm text-slate-500">
        <Link to="/register">Don't have an account?</Link>
        <Link to="/forgot-password">Forgot password</Link>
      </div>
    </AuthCard>
  );
}
