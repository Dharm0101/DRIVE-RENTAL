import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiUpload, FiX, FiCheckCircle, FiInfo, FiMapPin, FiTool } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { createVehicle, updateVehicle, getVehicle, clearVehicle } from '../../redux/slices/vehicleSlice';
import { VEHICLE_CATEGORIES, FUEL_TYPES, TRANSMISSION_TYPES, FEATURES_LIST } from '../../utils/constants';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';

const AddEditVehicle = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { vehicle, loading } = useSelector((state) => state.vehicle);

  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    model: '',
    year: new Date().getFullYear(),
    category: 'suv',
    description: '',
    fuelType: 'petrol',
    transmission: 'manual',
    seats: 4,
    pricePerDay: '',
    location: {
      address: '',
      city: '',
      state: '',
      pincode: '',
    },
    features: [],
  });

  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [imagesToDelete, setImagesToDelete] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      dispatch(getVehicle(id));
    }
    return () => {
      dispatch(clearVehicle());
    };
  }, [dispatch, id, isEdit]);

  useEffect(() => {
    if (isEdit && vehicle) {
      setFormData({
        title: vehicle.title || '',
        brand: vehicle.brand || '',
        model: vehicle.model || '',
        year: vehicle.year || new Date().getFullYear(),
        category: vehicle.category || 'suv',
        description: vehicle.description || '',
        fuelType: vehicle.fuelType || 'petrol',
        transmission: vehicle.transmission || 'manual',
        seats: vehicle.seats || 4,
        pricePerDay: vehicle.pricePerDay || '',
        location: vehicle.location || { address: '', city: '', state: '', pincode: '' },
        features: vehicle.features || [],
      });
      setExistingImages(vehicle.images || []);
    }
  }, [isEdit, vehicle]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        location: { ...prev.location, [field]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFeatureToggle = (feature) => {
    setFormData((prev) => {
      const exists = prev.features.includes(feature);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((f) => f !== feature)
          : [...prev.features, feature],
      };
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
  };

  const removeNewImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (image) => {
    setExistingImages((prev) => prev.filter((img) => img.publicId !== image.publicId));
    setImagesToDelete((prev) => [...prev, image.publicId]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEdit && images.length === 0) {
      return toast.error('Please upload at least one image');
    }

    setSubmitting(true);
    const data = new FormData();
    
    // Basic fields
    const textFields = ['title', 'brand', 'model', 'year', 'category', 'description', 'fuelType', 'transmission', 'seats', 'pricePerDay'];
    textFields.forEach(field => data.append(field, formData[field]));
    
    // Arrays and Objects
    data.append('location', JSON.stringify(formData.location));
    data.append('features', JSON.stringify(formData.features));
    if (isEdit) {
      data.append('imagesToDelete', JSON.stringify(imagesToDelete));
    }
    
    // Files
    images.forEach((img) => {
      data.append('images', img);
    });

    try {
      if (isEdit) {
        await dispatch(updateVehicle({ id, formData: data })).unwrap();
        toast.success('Vehicle updated successfully');
      } else {
        await dispatch(createVehicle(data)).unwrap();
        toast.success('Vehicle created successfully');
      }
      navigate('/owner/vehicles');
    } catch (err) {
      toast.error(err || 'Failed to save vehicle');
    } finally {
      setSubmitting(false);
    }
  };

  if (isEdit && loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const inputClass = "w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all duration-300 font-medium";

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          {isEdit ? 'Edit Vehicle Details' : 'List a New Vehicle'}
        </h1>
        <p className="text-base text-gray-500 mt-2 font-medium">
          {isEdit ? 'Update the specifications and images for your vehicle.' : 'Fill in the details below to add a new vehicle to your fleet.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Basic Info Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 transition-shadow duration-300 hover:shadow-md">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <FiInfo className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Basic Information</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Vehicle Title" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Mercedes CLA 200 AMG" required />
            <Input label="Price Per Day (₹)" name="pricePerDay" type="number" min="0" value={formData.pricePerDay} onChange={handleChange} placeholder="e.g. 5000" required />
            <Input label="Brand" name="brand" value={formData.brand} onChange={handleChange} placeholder="e.g. Mercedes" required />
            <Input label="Model" name="model" value={formData.model} onChange={handleChange} placeholder="e.g. CLA" required />
            <Input label="Year" name="year" type="number" min="1990" max={new Date().getFullYear() + 1} value={formData.year} onChange={handleChange} required />
            
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className={inputClass}>
                {VEHICLE_CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
          </div>
          
          <div className="space-y-1.5 mt-6">
            <label className="block text-sm font-semibold text-gray-700">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              required
              className={`${inputClass} resize-none`}
              placeholder="Describe your vehicle's condition, unique features, and any rules for renters..."
            />
          </div>
        </div>

        {/* Specifications Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 transition-shadow duration-300 hover:shadow-md">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
              <FiTool className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Specifications & Features</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">Fuel Type</label>
              <select name="fuelType" value={formData.fuelType} onChange={handleChange} className={inputClass}>
                {FUEL_TYPES.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">Transmission</label>
              <select name="transmission" value={formData.transmission} onChange={handleChange} className={inputClass}>
                {TRANSMISSION_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <Input label="Seats" name="seats" type="number" min="1" max="15" value={formData.seats} onChange={handleChange} required />
          </div>

          <label className="block text-sm font-semibold text-gray-700 mb-4">Included Features</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FEATURES_LIST.map((feature) => {
              const isSelected = formData.features.includes(feature.value);
              return (
                <label key={feature.value} className={`relative flex items-center justify-between p-4 cursor-pointer rounded-2xl border-2 transition-all duration-300 ${isSelected ? 'border-primary-500 bg-primary-50/30' : 'border-gray-100 bg-gray-50 hover:bg-gray-100'}`}>
                  <span className={`text-sm font-bold ${isSelected ? 'text-primary-700' : 'text-gray-600'}`}>{feature.label}</span>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300 bg-white'}`}>
                    {isSelected && <FiCheckCircle className="w-3.5 h-3.5 text-white" />}
                  </div>
                  <input type="checkbox" checked={isSelected} onChange={() => handleFeatureToggle(feature.value)} className="hidden" />
                </label>
              );
            })}
          </div>
        </div>

        {/* Location Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 transition-shadow duration-300 hover:shadow-md">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
              <FiMapPin className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Pickup Location</h2>
          </div>
          
          <div className="space-y-6">
            <Input label="Full Address" name="location.address" value={formData.location.address} onChange={handleChange} required placeholder="Street address for vehicle pickup" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Input label="City" name="location.city" value={formData.location.city} onChange={handleChange} required />
              <Input label="State" name="location.state" value={formData.location.state} onChange={handleChange} required />
              <Input label="PIN Code" name="location.pincode" value={formData.location.pincode} onChange={handleChange} required />
            </div>
          </div>
        </div>

        {/* Images Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 transition-shadow duration-300 hover:shadow-md">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
              <FiUpload className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Vehicle Images</h2>
          </div>
          
          {/* Image Previews */}
          {(existingImages.length > 0 || images.length > 0) && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {existingImages.map((img, idx) => (
                <div key={`exist-${idx}`} className="relative group aspect-video rounded-xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm">
                  <img src={img.url} alt={`Existing ${idx}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button type="button" onClick={() => removeExistingImage(img)} className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transform scale-0 group-hover:scale-100 transition-transform">
                      <FiX size={20} />
                    </button>
                  </div>
                </div>
              ))}
              {images.map((img, idx) => (
                <div key={`new-${idx}`} className="relative group aspect-video rounded-xl overflow-hidden bg-gray-100 border border-primary-200 shadow-sm ring-2 ring-primary-500/20">
                  <img src={URL.createObjectURL(img)} alt={`New ${idx}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button type="button" onClick={() => removeNewImage(idx)} className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transform scale-0 group-hover:scale-100 transition-transform">
                      <FiX size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Upload Area */}
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-gray-300 border-dashed rounded-2xl cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-primary-500 transition-all duration-300 group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <div className="p-4 bg-white rounded-full shadow-sm group-hover:scale-110 transition-transform duration-300 mb-3">
                  <FiUpload className="w-6 h-6 text-primary-500" />
                </div>
                <p className="text-sm text-gray-500 font-medium"><span className="text-primary-600 font-bold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-gray-400 mt-2 font-medium">PNG, JPG, WEBP (Max 5MB per image)</p>
              </div>
              <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="sticky bottom-4 z-10 flex justify-end gap-4 p-4 bg-white/80 backdrop-blur-xl border border-gray-100 rounded-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.08)]">
          <button type="button" onClick={() => navigate('/owner/vehicles')} disabled={submitting} className="px-8 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-all">
            Cancel
          </button>
          <button type="submit" disabled={submitting} className="flex items-center justify-center min-w-[160px] px-8 py-3 rounded-xl font-bold text-white bg-gray-900 hover:bg-black shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
            {submitting ? <Spinner size="sm" /> : isEdit ? 'Save Changes' : 'List Vehicle'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEditVehicle;
