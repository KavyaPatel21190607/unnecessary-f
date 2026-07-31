import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import AuthCard from '../components/AuthCard.jsx';
import Button from '../components/Button.jsx';
import { api } from '../api/client.js';

export default function ForgotPassword() {
  const { register, handleSubmit } = useForm();
  const mutation = useMutation({ mutationFn: (values) => api.post('/auth/forgot-password', values) });
  return (
    <AuthCard title="Reset password">
      <form className="space-y-4" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
        <input className="w-full rounded-md border border-slate-300 bg-transparent px-3 py-2 dark:border-slate-700" placeholder="Email" type="email" {...register('email', { required: true })} />
        <Button className="w-full" disabled={mutation.isPending}>Send reset email</Button>
      </form>
      {mutation.isSuccess ? <p className="mt-4 text-sm text-guard">Reset instructions were sent if the account exists.</p> : null}
      <Link className="mt-4 block text-sm text-slate-500" to="/login">Back to login</Link>
    </AuthCard>
  );
}
