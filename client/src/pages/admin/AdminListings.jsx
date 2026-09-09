import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPendingVehicles, approveVehicle } from '../../redux/slices/vehicleSlice';
import toast from 'react-hot-toast';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';
import { FiCheck, FiX, FiTruck } from 'react-icons/fi';

const AdminListings = () => {
  const dispatch = useDispatch();
  const { pendingVehicles, loading } = useSelector((state) => state.vehicle);

  useEffect(() => {
    dispatch(getPendingVehicles());
  }, [dispatch]);

  const handleStatusUpdate = async (id, status) => {
    try {
      await dispatch(approveVehicle({ id, status })).unwrap();
      toast.success(`Vehicle ${status === 'approved' ? 'approved' : 'rejected'} successfully`);
    } catch (err) {
      toast.error(err || 'Failed to update vehicle status');
    }
  };

  if (loading && pendingVehicles.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center border border-purple-500/20 text-purple-500">
          <FiTruck className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Review Vehicles</h1>
          <p className="text-sm text-gray-500">Review and approve new vehicle listings</p>
        </div>
      </div>

      {pendingVehicles.length === 0 ? (
        <EmptyState
          title="All caught up!"
          description="There are no pending vehicles to review."
        />
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {pendingVehicles.map((vehicle) => (
            <div key={vehicle._id} className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row gap-6 shadow-sm">
              <div className="w-full md:w-64 aspect-video rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                <img 
                  src={vehicle.images?.[0]?.url || vehicle.images?.[0]} 
                  alt={vehicle.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-gray-900">{vehicle.title}</h3>
                    <span className="px-3 py-1 bg-amber-50 text-amber-600 border border-amber-200 rounded-full text-xs font-semibold">Pending</span>
                  </div>
                  <p className="text-gray-500 text-sm">{vehicle.brand} {vehicle.model} • {vehicle.year}</p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Category</p>
                    <p className="text-sm text-gray-900 capitalize">{vehicle.category}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Price/Day</p>
                    <p className="text-sm text-gray-900 font-semibold text-primary-600">₹{vehicle.pricePerDay}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Owner</p>
                    <p className="text-sm text-gray-900">{vehicle.owner?.name || 'Admin'}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Location</p>
                    <p className="text-sm text-gray-900">{vehicle.location?.city}</p>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    onClick={() => handleStatusUpdate(vehicle._id, 'rejected')}
                    className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg flex items-center gap-2 transition-colors font-medium text-sm border border-red-200"
                  >
                    <FiX /> Reject
                  </button>
                  <button 
                    onClick={() => handleStatusUpdate(vehicle._id, 'approved')}
                    className="px-4 py-2 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg flex items-center gap-2 transition-colors font-medium text-sm border border-green-200"
                  >
                    <FiCheck /> Approve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminListings;
