import { useState } from 'react';
import { FiSearch, FiX, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { VEHICLE_CATEGORIES, FUEL_TYPES, TRANSMISSION_TYPES } from '../../utils/constants';
import StarRating from '../common/StarRating';
import Button from '../common/Button';

const VehicleFilter = ({ filters, onFilterChange, onClear, className = '' }) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    fuel: true,
    transmission: true,
    rating: false,
  });

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCheckbox = (field, value) => {
    const current = filters[field] || [];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onFilterChange({ ...filters, [field]: updated });
  };

  const Section = ({ id, title, children }) => (
    <div className="border-b border-gray-100 pb-4">
      <button
        onClick={() => toggleSection(id)}
        className="flex items-center justify-between w-full py-2 text-sm font-semibold text-gray-900"
      >
        {title}
        {expandedSections[id] ? (
          <FiChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <FiChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>
      {expandedSections[id] && <div className="mt-2 space-y-2">{children}</div>}
    </div>
  );

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Search */}
      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search vehicles..."
          value={filters.search || ''}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all shadow-sm"
        />
      </div>

      {/* Category */}
      <Section id="category" title="Category">
        {VEHICLE_CATEGORIES.map((cat) => (
          <label
            key={cat.value}
            className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <input
              type="checkbox"
              checked={(filters.category || []).includes(cat.value)}
              onChange={() => handleCheckbox('category', cat.value)}
              className="w-4 h-4 rounded border-gray-300 bg-white text-primary-600 focus:ring-primary-500/30"
            />
            <span className="text-sm text-gray-700">
              {cat.icon} {cat.label}
            </span>
          </label>
        ))}
      </Section>

      {/* Price Range */}
      <Section id="price" title="Price Range (₹/day)">
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={(e) =>
              onFilterChange({ ...filters, minPrice: e.target.value })
            }
            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all shadow-sm"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={(e) =>
              onFilterChange({ ...filters, maxPrice: e.target.value })
            }
            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all shadow-sm"
          />
        </div>
      </Section>

      {/* Fuel Type */}
      <Section id="fuel" title="Fuel Type">
        {FUEL_TYPES.map((fuel) => (
          <label
            key={fuel.value}
            className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <input
              type="checkbox"
              checked={(filters.fuelType || []).includes(fuel.value)}
              onChange={() => handleCheckbox('fuelType', fuel.value)}
              className="w-4 h-4 rounded border-gray-300 bg-white text-primary-600 focus:ring-primary-500/30"
            />
            <span className="text-sm text-gray-700">{fuel.label}</span>
          </label>
        ))}
      </Section>

      {/* Transmission */}
      <Section id="transmission" title="Transmission">
        {TRANSMISSION_TYPES.map((t) => (
          <label
            key={t.value}
            className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <input
              type="radio"
              name="transmission"
              checked={filters.transmission === t.value}
              onChange={() =>
                onFilterChange({ ...filters, transmission: t.value })
              }
              className="w-4 h-4 border-gray-300 bg-white text-primary-600 focus:ring-primary-500/30"
            />
            <span className="text-sm text-gray-700">{t.label}</span>
          </label>
        ))}
      </Section>

      {/* Min Rating */}
      <Section id="rating" title="Minimum Rating">
        <StarRating
          rating={filters.minRating || 0}
          onRate={(r) => onFilterChange({ ...filters, minRating: r })}
          interactive
          size="md"
        />
      </Section>

      {/* Buttons */}
      <div className="flex gap-2 pt-2">
        <Button variant="ghost" size="sm" onClick={onClear} className="flex-1">
          <FiX className="w-4 h-4 mr-1" />
          Clear
        </Button>
      </div>
    </div>
  );
};

export default VehicleFilter;
