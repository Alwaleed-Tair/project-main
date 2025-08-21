'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface FilterOption {
  key: string;
  label: string;
}

interface SearchFilterProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  filters: FilterOption[];
  activeFilters: string[];
  onFilterChange: (filters: string[]) => void;
  searchPlaceholder?: string;
  className?: string;
}

export function SearchFilter({
  searchValue,
  onSearchChange,
  filters,
  activeFilters,
  onFilterChange,
  searchPlaceholder = "البحث...",
  className = ""
}: SearchFilterProps) {
  const [showFilters, setShowFilters] = useState(false);

  const toggleFilter = (filterKey: string) => {
    if (activeFilters.includes(filterKey)) {
      onFilterChange(activeFilters.filter(f => f !== filterKey));
    } else {
      onFilterChange([...activeFilters, filterKey]);
    }
  };

  const clearAllFilters = () => {
    onFilterChange([]);
    onSearchChange('');
  };

  const hasActiveFilters = activeFilters.length > 0 || searchValue.length > 0;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          type="text"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-4 pr-10 focus-ring"
        />
      </div>

      {/* Filter Controls */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2"
        >
          <Filter className="w-4 h-4" />
          تصفية
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-red-600 hover:text-red-700 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            مسح الكل
          </Button>
        )}
      </div>

      {/* Filter Tags */}
      {showFilters && (
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter.key}
              variant={activeFilters.includes(filter.key) ? "default" : "outline"}
              size="sm"
              onClick={() => toggleFilter(filter.key)}
              className="text-xs"
            >
              {filter.label}
            </Button>
          ))}
        </div>
      )}

      {/* Active Filters Display */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((filterKey) => {
            const filter = filters.find(f => f.key === filterKey);
            return filter ? (
              <div
                key={filterKey}
                className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-2"
              >
                {filter.label}
                <button
                  onClick={() => toggleFilter(filterKey)}
                  className="hover:text-primary/70"
                  aria-label={`إزالة فلتر ${filter.label}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : null;
          })}
        </div>
      )}
    </div>
  );
}