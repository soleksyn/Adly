import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { adsApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCategories } from '../context/CategoryContext';

const CreateAdSchema = Yup.object().shape({
  title: Yup.string().min(5, 'Title is too short').max(100).required('Title is required'),
  description: Yup.string().min(20, 'Provide more details').max(4000).required('Description is required'),
  categoryId: Yup.number().required('Category is required'),
  type: Yup.number().required('Type is required'),
  price: Yup.number().when('type', {
    is: (val) => Number(val) === 0,
    then: () => Yup.number().min(0, 'Price cannot be negative').required('Price is required for commercial ads'),
    otherwise: () => Yup.number().nullable().notRequired(),
  }),
  city: Yup.string().max(100).nullable(),
});


export default function CreateAd() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { categories } = useCategories();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleSubmit = async (values) => {
    if (!user) { navigate('/login'); return; }
    setServerError('');
    setLoading(true);

    try {
      const payload = {
        ...values,
        type: Number(values.type),
        categoryId: Number(values.categoryId),
        price: Number(values.type) === 0 ? Number(values.price) : null,
        subCategoryId: values.subCategoryId ? Number(values.subCategoryId) : null,
      };

      const res = await adsApi.create(payload);
      navigate(`/ads/${res.data.id}`);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to create ad');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="bg-white rounded-2xl p-8 shadow-soft">
        <div className="mb-8">
          <h1 className="text-2xl font-bold" style={{ color: '#0f1f18' }}>Post an Ad</h1>
          <p className="text-sm text-gray-400 mt-1">Fill in the details to reach more buyers</p>
        </div>

        {serverError && (
          <div className="rounded-[14px] px-4 py-3 mb-6 text-sm bg-red-50 text-red-500">{serverError}</div>
        )}

        <Formik
          initialValues={{
            title: '',
            description: '',
            type: 0,
            price: '',
            city: '',
            categoryId: '',
            subCategoryId: '',
          }}
          validationSchema={CreateAdSchema}
          onSubmit={handleSubmit}
        >
          {({ values }) => (
            <Form className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Title</label>
                  <Field name="title" className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50" placeholder="What are you offering?" />
                  <ErrorMessage name="title" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Category</label>
                    <Field name="categoryId" as="select" className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50">
                      <option value="">Select Category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </Field>
                    <ErrorMessage name="categoryId" component="div" className="text-red-400 text-xs mt-1" />
                  </div>

                  {(() => {
                    const selectedCat = categories.find(c => String(c.id) === String(values.categoryId));
                    const subs = selectedCat?.subCategories || [];
                    if (subs.length === 0) return null;
                    return (
                      <div>
                        <label className="block text-sm font-medium mb-1.5 text-gray-600">Subcategory</label>
                        <Field name="subCategoryId" as="select" className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50">
                          <option value="">All {selectedCat.name}</option>
                          {subs.map((sc) => (
                            <option key={sc.id} value={sc.id}>{sc.name}</option>
                          ))}
                        </Field>
                      </div>
                    );
                  })()}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Description</label>
                  <Field name="description" as="textarea" rows={6} className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50 resize-none" placeholder="Describe your item or service..." />
                  <ErrorMessage name="description" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Type</label>
                    <Field name="type" as="select" className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50">
                      <option value={0}>Commercial</option>
                      <option value={1}>Non-Commercial</option>
                    </Field>
                  </div>

                  {Number(values.type) === 0 && (
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-gray-600">Price ($)</label>
                      <Field name="price" type="number" step="0.01" className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50" placeholder="0.00" />
                      <ErrorMessage name="price" component="div" className="text-red-400 text-xs mt-1" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">City</label>
                  <Field name="city" className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50" placeholder="City (optional)" />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-[20px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  style={{ backgroundColor: '#00C896' }}
                >
                  {loading ? 'Posting...' : 'Post Ad'}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
