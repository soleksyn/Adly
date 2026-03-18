import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { authApi } from '../api';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Please enter a valid email address').required('Email is required'),
  password: Yup.string().min(6, 'Password is at least 6 characters').required('Password is required'),
});



export default function Login() {
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (values) => {
    setServerError('');
    setLoading(true);
    try {
      const res = await authApi.login(values);
      login(res.data);
      navigate('/ads');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-1 text-[var(--color-dark)]">Welcome back</h1>
          <p className="text-sm text-gray-400">Log in to manage your ads</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-soft">
          {serverError && (
            <div className="rounded-[14px] px-4 py-3 mb-5 text-sm bg-red-50 text-red-500">{serverError}</div>
          )}

          <Formik initialValues={{ email: '', password: '' }} validationSchema={LoginSchema} onSubmit={handleSubmit}>
            {() => (
              <Form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Email</label>
                  <Field name="email" type="email" placeholder="email@example.com"
                    className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50`} />
                  <ErrorMessage name="email" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Password</label>
                  <Field name="password" type="password" placeholder="••••••••"
                    className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50`} />
                  <ErrorMessage name="password" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <Button type="submit" loading={loading} className="w-full mt-2">
                  Login
                </Button>
              </Form>
            )}
          </Formik>
        </div>

        <p className="text-center text-sm text-gray-400 mt-5">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-medium text-[var(--color-primary)]">Register</Link>
        </p>
      </div>
    </div>
  );
}
