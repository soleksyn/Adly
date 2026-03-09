import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { adsApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCategories } from '../context/CategoryContext';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const CreateAdSchema = Yup.object().shape({
  title: Yup.string()
    .min(5, 'Title must be at least 5 characters long')
    .max(100, 'Title cannot exceed 100 characters')
    .matches(/^[a-zA-Z0-9\s!?.,-]+$/, 'Title contains invalid characters')
    .required('Please provide a title for your ad'),
  description: Yup.string()
    .min(20, 'Please provide a more detailed description (min. 20 characters)')
    .max(4000, 'Description is too long')
    .required('Description is required so users know what you are offering'),
  categoryId: Yup.number().required('Please select a category'),
  type: Yup.number().required('Please select the ad type'),
  price: Yup.number().when('type', {
    is: (val) => Number(val) === 0,
    then: () => Yup.number().min(0, 'Price cannot be negative').required('Price is required for commercial ads'),
    otherwise: () => Yup.number().nullable().notRequired()
  })
});

export default function CreateAd() {
  const { categories } = useCategories();
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
  }, [user, navigate]);

  const handleSubmit = async (values) => {
    setServerError('');
    setLoading(true);
    try {
      const payload = {
        ...values,
        categoryId: Number(values.categoryId),
        type: Number(values.type),
        subCategoryId: values.subCategoryId ? Number(values.subCategoryId) : null,
      };
      const res = await adsApi.create(payload);
      const createdAdId = res.data.id;

      navigate(`/ads/${createdAdId}`);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to create ad');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-[var(--color-dark)]">Post an Ad</h1>
        <p className="text-sm text-gray-400 mt-1">Fill in the details below</p>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-[var(--color-primary-border)]">
        {serverError && (
          <div className="rounded-[14px] px-4 py-3 mb-5 text-sm bg-red-50 text-red-500">{serverError}</div>
        )}

        <Formik
          enableReinitialize
          initialValues={{ title: '', description: '', type: 0, price: '', categoryId: categories[0]?.id ?? '', subCategoryId: '' }}
          validationSchema={CreateAdSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, values, setFieldValue }) => (
            <Form className="space-y-6">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Title</label>
                  <Field name="title" as={Input} type="text" placeholder="Ad title" hasError={errors.title && touched.title} />
                  <ErrorMessage name="title" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Description</label>
                  <Field name="description" as="textarea" rows={5} placeholder="Describe your ad..."
                    className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all border resize-none border-[var(--color-primary-border)] focus:border-[var(--color-primary)]"
                  />
                  <ErrorMessage name="description" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Category</label>
                    <Field name="categoryId" as={Select} hasError={errors.categoryId && touched.categoryId}>
                      <option value="" disabled>Select category</option>
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </Field>
                    <ErrorMessage name="categoryId" component="div" className="text-red-400 text-xs mt-1" />
                  </div>

                  {/* Subcategory */}
                  {(() => {
                    const selectedCat = categories.find(c => String(c.id) === String(values.categoryId));
                    const subs = selectedCat?.subCategories || [];
                    if (subs.length === 0) return null;
                    return (
                      <div>
                        <label className="block text-sm font-medium mb-1.5 text-gray-600">Subcategory <span className="text-gray-300">(optional)</span></label>
                        <Field
                          name="subCategoryId"
                          as={Select}
                          onChange={(e) => setFieldValue('subCategoryId', e.target.value)}
                        >
                          <option value="">All {selectedCat?.name}</option>
                          {subs.map((sc) => <option key={sc.id} value={sc.id}>{sc.name}</option>)}
                        </Field>
                      </div>
                    );
                  })()}
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Type</label>
                    <Field name="type" as={Select} hasError={errors.type && touched.type}>
                      <option value={0}>Commercial</option>
                      <option value={1}>Non-Commercial</option>
                    </Field>
                    <ErrorMessage name="type" component="div" className="text-red-400 text-xs mt-1" />
                  </div>
                </div>

                {Number(values.type) === 0 && (
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Price ($)</label>
                    <Field name="price" as={Input} type="number" placeholder="Enter price" min="0" step="0.01" hasError={errors.price && touched.price} />
                    <ErrorMessage name="price" component="div" className="text-red-400 text-xs mt-1" />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">City <span className="text-gray-300">(optional)</span></label>
                  <Field name="city" as={Input} type="text" placeholder="e.g. Kyiv" />
                </div>
              </div>

              <div className="pt-2">
                <Button type="submit" loading={loading} className="w-full">
                  Publish Ad
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
