import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { authApi } from '../api';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const RegisterSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters')
    .matches(/^[A-Za-z\s]+$/, 'Name can only contain alphabet characters')
    .required('Name is required'),
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .matches(/[a-zA-Z]/, 'Password must contain at least one letter')
    .matches(/\d/, 'Password must contain at least one number')
    .required('Password is required'),
});

const inputBase = 'w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all';

const calculateStrength = (pass) => {
  if (!pass) return 0;
  let score = 0;
  if (pass.length >= 6) score += 1;
  if (pass.length >= 8) score += 1;
  if (/[A-Z]/.test(pass)) score += 1;
  if (/\d/.test(pass)) score += 1;
  if (/[^a-zA-Z\d]/.test(pass)) score += 1;
  return Math.min(4, score); // 0: None, 1: Weak, 2: Medium, 3: Good, 4: Strong
};

const strengthColors = {
  0: '#e5e7eb',
  1: '#f87171',
  2: '#fbbf24',
  3: 'var(--color-primary)',
  4: 'var(--color-primary-hover)',
};
const strengthLabels = {
  0: '', 1: 'Weak', 2: 'Medium', 3: 'Good', 4: 'Strong'
};

export default function Register() {
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (values) => {
    setServerError('');
    setLoading(true);
    try {
      const res = await authApi.register(values);
      login(res.data);
      navigate('/ads');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-1 text-[var(--color-dark)]">Create an account</h1>
          <p className="text-sm text-gray-400">Join Adly and post your first ad today</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-soft">
          {serverError && (
            <div className="rounded-[14px] px-4 py-3 mb-5 text-sm bg-red-50 text-red-500">{serverError}</div>
          )}

          <Formik initialValues={{ name: '', email: '', password: '' }} validationSchema={RegisterSchema} onSubmit={handleSubmit}>
            {({ errors, touched, values }) => {
              const strength = calculateStrength(values.password);
              return (
                <Form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Name</label>
                    <Field name="name" type="text" placeholder="Your Name"
                      className={`${inputBase} bg-gray-50 ${errors.name && touched.name ? 'border-red-400' : ''}`} />
                    <ErrorMessage name="name" component="div" className="text-red-400 text-xs mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Email</label>
                    <Field name="email" type="email" placeholder="email@example.com"
                      className={`${inputBase} bg-gray-50 ${errors.email && touched.email ? 'border-red-400' : ''}`} />
                    <ErrorMessage name="email" component="div" className="text-red-400 text-xs mt-1" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Password</label>
                    <Field name="password" type="password" placeholder="At least 6 chars, 1 letter, 1 number"
                      className={`${inputBase} bg-gray-50 ${errors.password && touched.password ? 'border-red-400' : ''}`} />
                    
                    {/* Password Strength Meter */}
                    {values.password && (
                      <div className="mt-2">
                        <div className="flex gap-1 mb-1">
                          {[1, 2, 3, 4].map((level) => (
                            <div key={level} className="h-1.5 flex-1 rounded-full transition-all duration-300"
                                 style={{ backgroundColor: level <= strength ? strengthColors[strength] : '#e5e7eb' }} />
                          ))}
                        </div>
                        <div className="text-xs text-right" style={{ color: strengthColors[strength] }}>
                          {strengthLabels[strength]}
                        </div>
                      </div>
                    )}
                    <ErrorMessage name="password" component="div" className="text-red-400 text-xs mt-1" />
                  </div>

                  <Button type="submit" loading={loading} className="w-full mt-2">
                    Register
                  </Button>
                </Form>
              );
            }}
          </Formik>
        </div>

        <p className="text-center text-sm text-gray-400 mt-5">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-[var(--color-primary)]">Login</Link>
        </p>
      </div>
    </div>
  );
}
