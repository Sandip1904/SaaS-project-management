import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { resetPassword } from '../firebase/auth';

const schema = z.object({ email: z.string().email() });

const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    try {
      await resetPassword(data.email);
      alert('Password reset email sent!');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold mb-2">Reset password</h1>
        <p className="text-gray-500 mb-6">Enter your email to receive reset link</p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Email" {...register('email')} error={errors.email?.message} />
          <Button type="submit" loading={isSubmitting} className="w-full">Send reset link</Button>
        </form>
        <p className="mt-4 text-center text-sm">
          <Link to="/login" className="text-primary-600">Back to login</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;