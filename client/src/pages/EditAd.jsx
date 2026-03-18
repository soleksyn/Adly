import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { adsApi } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCategories } from '../context/CategoryContext';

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

  if (loading) return <div className="text-center py-20 text-sm text-[#00C896]">Loading...</div>;
  if (!ad) return <div className="text-center py-20 text-gray-400">Ad not found</div>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="bg-white rounded-2xl p-8 shadow-soft">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: '#0f1f18' }}>Edit Ad</h1>
            <p className="text-sm text-gray-400 mt-1">Update your announcement details</p>
          </div>
          <button
            onClick={() => navigate(`/ads/${id}`)}
            className="text-sm font-medium text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {serverError && (
          <div className="rounded-[14px] px-4 py-3 mb-6 text-sm bg-red-50 text-red-500">{serverError}</div>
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
          {({ values }) => (
            <Form className="space-y-6">

              <div className="p-5 bg-gray-50 rounded-2xl">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Ad Status</label>
                <Field name="status" as="select" className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-white shadow-sm`}>
                  <option value={0}>Active</option>
                  <option value={1}>Paused</option>
                  <option value={2}>Archived</option>
                </Field>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">Title</label>
                  <Field name="title" className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50`} placeholder="Title" />
                  <ErrorMessage name="title" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Category</label>
                    <Field name="categoryId" as="select" className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50`}>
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
                        <Field name="subCategoryId" as="select" className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50`}>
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
                  <Field name="description" as="textarea" rows={6} className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50 resize-none`} placeholder="Description" />
                  <ErrorMessage name="description" component="div" className="text-red-400 text-xs mt-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-gray-600">Type</label>
                    <Field name="type" as="select" className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50`}>
                      <option value={0}>Commercial</option>
                      <option value={1}>Non-Commercial</option>
                    </Field>
                  </div>

                  {Number(values.type) === 0 && (
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-gray-600">Price ($)</label>
                      <Field name="price" type="number" step="0.01" className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50`} placeholder="0.00" />
                      <ErrorMessage name="price" component="div" className="text-red-400 text-xs mt-1" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-gray-600">City</label>
                  <Field name="city" className={`w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-gray-50`} placeholder="City (optional)" />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-[20px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  style={{ backgroundColor: '#00C896' }}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/ads/${id}`)}
                  className="flex-1 py-3 rounded-[20px] font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                >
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
