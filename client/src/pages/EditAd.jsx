import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { adsApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCategories } from '../context/CategoryContext';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

const EditAdSchema = Yup.object().shape({
  title: Yup.string().min(5).max(100).required('Title is required'),
  description: Yup.string().min(20).max(4000).required('Description is required'),
  categoryId: Yup.number().required('Category is required'),
  type: Yup.number().required('Type is required'),
  price: Yup.number().when('type', {
    is: (val) => Number(val) === 0,
    then: () => Yup.number().min(0).required('Price is required for commercial ads'),
    otherwise: () => Yup.number().nullable().notRequired(),
  }),
  city: Yup.string().max(100).nullable(),
  status: Yup.number().required(),
});

export default function EditAd() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { categories } = useCategories();
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    adsApi.getById(id).then((adRes) => {
      const adData = adRes.data;
      if (adData.userId !== user.userId) { navigate('/ads'); return; }
      setAd(adData);
    }).finally(() => setLoading(false));
  }, [id, user, navigate]);

  const handleSubmit = async (values) => {
    setServerError('');
    setLoading(true);
    try {
      await adsApi.update(id, {
        ...values,
        type: Number(values.type),
        categoryId: Number(values.categoryId),
        status: Number(values.status),
        price: Number(values.type) === 0 ? Number(values.price) : null,
        subCategoryId: values.subCategoryId ? Number(values.subCategoryId) : null,
      });

      navigate(`/ads/${id}`);
    } catch (err) {
      setServerError(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-sm text-[var(--color-primary)]">Loading...</div>;
  if (!ad) return <div className="text-center py-20 text-gray-400">Ad not found</div>;

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-[var(--color-dark)]">Edit Ad</h1>
        <p className="text-sm text-gray-400 mt-1">Update the details of your ad</p>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-[var(--color-primary-border)]">
        {serverError && (
          <div className="rounded-[14px] px-4 py-3 mb-5 text-sm bg-red-50 text-red-500">{serverError}</div>
        )}

        <Formik
          enableReinitialize
          initialValues={{
            title: ad.title,
            description: ad.description,
            type: ad.type,
            price: ad.price ?? '',
            city: ad.city ?? '',
            categoryId: ad.categoryId,
            subCategoryId: ad.subCategoryId ?? '',
            status: ad.status,
          }}
          validationSchema={EditAdSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, values, setFieldValue }) => (
            <Form className="space-y-6">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Title</label>
                  <Field name="title" as={Input} type="text" hasError={errors.title && touched.title} />
                  <ErrorMessage name="title" component="div" className="text-red-400 text-xs mt-1" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Description</label>
                  <Field name="description" as="textarea" rows={5} className="w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all border resize-none border-[var(--color-primary-border)] focus:border-[var(--color-primary)]" />
                  <ErrorMessage name="description" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Category</label>
                    <Field name="categoryId" as={Select} hasError={errors.categoryId && touched.categoryId}>
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </Field>
                  </div>

                  {/* Subcategory */}
                  {(() => {
                    const selectedCat = categories.find(c => String(c.id) === String(values.categoryId));
                    const subs = selectedCat?.subCategories || [];
                    if (subs.length === 0) return null;
                    return (
                      <div>
                        <label className="block text-sm font-medium mb-1.5 text-gray-600">Subcategory</label>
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
                  </div>
                </div>

                {Number(values.type) === 0 && (
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Price ($)</label>
                    <Field name="price" type="number" min="0" step="0.01" as={Input} hasError={errors.price && touched.price} />
                    <ErrorMessage name="price" component="div" className="text-red-400 text-xs mt-1" />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">City</label>
                    <Field name="city" type="text" placeholder="e.g. Kyiv" as={Input} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Status</label>
                    <Field name="status" as={Select}>
                      <option value={0}>Active</option>
                      <option value={1}>Paused</option>
                      <option value={2}>Archived</option>
                    </Field>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" loading={loading} className="flex-1">
                  Save Changes
                </Button>
                <button type="button" onClick={() => navigate(`/ads/${id}`)} disabled={loading}
                  className="flex-1 py-2.5 rounded-[20px] font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 transition-colors cursor-pointer">
                  Cancel
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
