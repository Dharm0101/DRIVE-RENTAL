import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiX } from 'react-icons/fi';
import { getVehicles } from '../../redux/slices/vehicleSlice';
import VehicleCard from '../../components/vehicle/VehicleCard';
import VehicleFilter from '../../components/vehicle/VehicleFilter';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';
import Spinner from '../../components/common/Spinner';

const Vehicles = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { vehicles, loading, error, page, pages, total } = useSelector((state) => state.vehicle);
  
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(searchParams.get('page') || '1');
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.getAll('category') || [],
    fuelType: searchParams.getAll('fuelType') || [],
    transmission: searchParams.get('transmission') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    minRating: searchParams.get('minRating') || '',
  });

  useEffect(() => {
    // Update searchParams when filters change
    const params = new URLSearchParams();
    if (filters.search) params.set('search', filters.search);
    if (filters.transmission) params.set('transmission', filters.transmission);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.minRating) params.set('minRating', filters.minRating);
    
    filters.category.forEach(c => params.append('category', c));
    filters.fuelType.forEach(f => params.append('fuelType', f));
    
    params.set('page', currentPage);

    setSearchParams(params, { replace: true });
    
    // Fetch vehicles
    dispatch(getVehicles(Object.fromEntries(params)));
  }, [currentPage, filters, dispatch, setSearchParams]);

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    setCurrentPage(newPage.toString());
    setSearchParams(params);
    dispatch(getVehicles(Object.fromEntries(params)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      category: [],
      fuelType: [],
      transmission: '',
      minPrice: '',
      maxPrice: '',
      minRating: '',
    });
    setCurrentPage('1');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50/40 pt-20 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 car-pattern pointer-events-none" />
      <div className="absolute top-40 -right-20 w-[500px] h-[500px] bg-indigo-100/20 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Ride</h1>
            <p className="text-gray-600">
              {total} vehicles available for your search
            </p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden p-2 rounded-xl bg-white text-gray-900 border border-gray-200 flex items-center gap-2 shadow-sm"
          >
            {showFilters ? <FiX /> : <FiFilter />}
            <span>Filters</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div
            className={`lg:w-1/4 flex-shrink-0 transition-all duration-300 ${
              showFilters ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <FiFilter className="text-primary-500" />
                Filters
              </h2>
              <VehicleFilter
                filters={filters}
                onFilterChange={setFilters}
                onClear={handleClearFilters}
              />
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:w-3/4 flex-1">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <Spinner size="lg" />
              </div>
            ) : error ? (
              <EmptyState
                title="Unable to load vehicles"
                description={error}
                actionLabel="Retry"
                onAction={() => dispatch(getVehicles(Object.fromEntries(searchParams)))}
              />
            ) : vehicles.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                  {vehicles.map((vehicle, idx) => (
                    <VehicleCard key={vehicle._id} vehicle={vehicle} index={idx} />
                  ))}
                </div>
                {pages > 1 && (
                  <Pagination
                    page={page}
                    pages={pages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            ) : (
              <EmptyState
                title="No vehicles found"
                description="Try adjusting your filters or search term to find what you're looking for."
                actionLabel="Clear Filters"
                onAction={handleClearFilters}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vehicles;
