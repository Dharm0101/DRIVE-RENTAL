import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiActivity } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { getMyVehicles, deleteVehicle } from '../../redux/slices/vehicleSlice';
import Spinner from '../../components/common/Spinner';
import EmptyState from '../../components/common/EmptyState';

const ManageVehicles = () => {
  const dispatch = useDispatch();
  const { myVehicles, loading } = useSelector((state) => state.vehicle);

  useEffect(() => {
    dispatch(getMyVehicles());
  }, [dispatch]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await dispatch(deleteVehicle(id)).unwrap();
        toast.success('Vehicle deleted successfully');
      } catch (err) {
        toast.error(err || 'Failed to delete vehicle');
      }
    }
  };

  if (loading && myVehicles.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl shadow-lg shadow-primary-500/30">
            <FiActivity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Manage Vehicles</h1>
            <p className="text-sm text-gray-500 font-medium mt-1">View and manage your entire fleet</p>
          </div>
        </div>
        <Link
          to="/owner/vehicles/new"
          className="group relative flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-black text-white rounded-xl transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:-translate-y-0.5 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600/0 via-primary-600/30 to-primary-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          <FiPlus className="relative z-10" />
          <span className="relative z-10">Add New Vehicle</span>
        </Link>
      </div>

      {myVehicles.length === 0 ? (
        <div className="pt-8">
          <EmptyState
            title="No vehicles found"
            description="You haven't listed any vehicles yet."
            actionLabel="List your first vehicle"
            onAction={() => window.location.href = '/owner/vehicles/new'}
          />
        </div>
      ) : (
        <div className="bg-white/80 backdrop-blur-xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-3xl overflow-hidden transition-all duration-300">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600 border-collapse">
              <thead className="bg-gray-50/50 backdrop-blur-sm text-xs uppercase tracking-wider text-gray-400 border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5 font-semibold">Vehicle Details</th>
                  <th className="px-8 py-5 font-semibold">Price/Day</th>
                  <th className="px-8 py-5 font-semibold">Status</th>
                  <th className="px-8 py-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {myVehicles.map((vehicle) => (
                  <tr key={vehicle._id} className="group hover:bg-blue-50/30 transition-colors duration-300">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-5">
                        <div className="w-20 h-14 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 shadow-sm border border-gray-200/50 group-hover:shadow-md transition-shadow duration-300">
                          <img
                            src={vehicle.images?.[0]?.url || vehicle.images?.[0] || 'https://via.placeholder.com/150'}
                            alt={vehicle.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-base">{vehicle.title}</div>
                          <div className="text-xs font-medium text-gray-400 mt-0.5">{vehicle.brand} &bull; {vehicle.model}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="inline-flex items-center font-bold text-gray-900 bg-gray-100/80 px-3 py-1 rounded-lg">
                        ₹{vehicle.pricePerDay?.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-bold border flex w-max items-center gap-1.5 ${
                        vehicle.status === 'approved' ? 'bg-green-50 text-green-600 border-green-200/60 shadow-[0_0_15px_rgba(34,197,94,0.15)]' :
                        vehicle.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border-yellow-200/60 shadow-[0_0_15px_rgba(234,179,8,0.15)]' :
                        'bg-red-50 text-red-600 border-red-200/60 shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${vehicle.status === 'approved' ? 'bg-green-500' : vehicle.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
                        {vehicle.status?.charAt(0).toUpperCase() + vehicle.status?.slice(1)}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/vehicles/${vehicle._id}`}
                          className="p-2.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all duration-200 hover:scale-110"
                          title="View"
                        >
                          <FiEye className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/owner/vehicles/edit/${vehicle._id}`}
                          className="p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 hover:scale-110"
                          title="Edit"
                        >
                          <FiEdit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(vehicle._id)}
                          className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 hover:scale-110"
                          title="Delete"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageVehicles;
