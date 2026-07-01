import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, IndianRupee, ChevronRight, Search, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuthStore } from '../store/authStore';

import { formatCurrency } from '../utils/formatters';

export default function Lots() {
  const [lots, setLots] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [newLot, setNewLot] = useState({
    name: '',
    address: '',
    latitude: '',
    longitude: '',
    floors: '3',
    pricePerHour: '50',
    evSurcharge: '0',
    open: '06:00',
    close: '23:00',
    amenities: 'CCTV, EV Charging, Wheelchair Access',
  });
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    const fetchLots = async () => {
      try {
        const { data } = await api.get('/lots');
        setLots(data.data);
      } catch (error) {
        console.error('Failed to fetch lots:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLots();
  }, []);

  const handleCreateLot = async () => {
    setCreateLoading(true);

    try {
      const payload = {
        name: newLot.name,
        address: newLot.address,
        latitude: newLot.latitude,
        longitude: newLot.longitude,
        floors: newLot.floors,
        pricePerHour: newLot.pricePerHour,
        evSurcharge: newLot.evSurcharge,
        operatingHours: {
          open: newLot.open,
          close: newLot.close,
        },
        amenities: newLot.amenities,
      };

      const { data } = await api.post('/admin/lots', payload);
      setLots((prev) => [data.data, ...prev]);
      toast.success('Parking lot added successfully');
      setShowCreateForm(false);
      setNewLot({
        name: '',
        address: '',
        latitude: '',
        longitude: '',
        floors: '3',
        pricePerHour: '50',
        evSurcharge: '0',
        open: '06:00',
        close: '23:00',
        amenities: 'CCTV, EV Charging, Wheelchair Access',
      });
    } catch (error) {
      console.error('Failed to create lot:', error);
      toast.error(error?.response?.data?.message || 'Failed to create lot');
    } finally {
      setCreateLoading(false);
    }
  };

  const filteredLots = lots.filter((lot) => {
    const queryLower = query.trim().toLowerCase();
    if (!queryLower) return true;
    return (
      lot.name.toLowerCase().includes(queryLower) ||
      lot.address.toLowerCase().includes(queryLower)
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Parking Lots</h1>
            <p className="text-gray-400 mb-4">Find and reserve parking near you</p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowCreateForm((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-sm font-medium"
            >
              <Plus size={16} />
              {showCreateForm ? 'Cancel' : 'Add Parking Lot'}
            </button>
          )}
        </div>

        {showCreateForm && (
          <div className="card mb-6 p-6 space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Name</label>
                <input
                  type="text"
                  value={newLot.name}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, name: e.target.value }))}
                  className="input-field w-full"
                  placeholder="Lot name"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Address</label>
                <input
                  type="text"
                  value={newLot.address}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, address: e.target.value }))}
                  className="input-field w-full"
                  placeholder="123 Main St"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Latitude</label>
                <input
                  type="number"
                  step="0.000001"
                  value={newLot.latitude}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, latitude: e.target.value }))}
                  className="input-field w-full"
                  placeholder="12.9716"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Longitude</label>
                <input
                  type="number"
                  step="0.000001"
                  value={newLot.longitude}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, longitude: e.target.value }))}
                  className="input-field w-full"
                  placeholder="77.6033"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Floors</label>
                <input
                  type="number"
                  min="1"
                  value={newLot.floors}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, floors: e.target.value }))}
                  className="input-field w-full"
                  placeholder="3"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Price per hour</label>
                <input
                  type="number"
                  min="0"
                  value={newLot.pricePerHour}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, pricePerHour: e.target.value }))}
                  className="input-field w-full"
                  placeholder="50"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">EV surcharge</label>
                <input
                  type="number"
                  min="0"
                  value={newLot.evSurcharge}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, evSurcharge: e.target.value }))}
                  className="input-field w-full"
                  placeholder="20"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Open</label>
                <input
                  type="time"
                  value={newLot.open}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, open: e.target.value }))}
                  className="input-field w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Close</label>
                <input
                  type="time"
                  value={newLot.close}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, close: e.target.value }))}
                  className="input-field w-full"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Amenities</label>
                <input
                  type="text"
                  value={newLot.amenities}
                  onChange={(e) => setNewLot((prev) => ({ ...prev, amenities: e.target.value }))}
                  className="input-field w-full"
                  placeholder="CCTV, EV Charging, Restrooms"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-end">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateLot}
                className="btn-primary"
                disabled={createLoading}
              >
                {createLoading ? 'Creating...' : 'Create Lot'}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="relative max-w-xl mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by location, address, or lot name"
          className="input-field pl-11 pr-4 w-full"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredLots.map((lot) => (
          <Link
            key={lot._id}
            to={`/lots/${lot._id}`}
            className="card hover:border-accent/50 transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-lg group-hover:text-accent transition-colors">
                {lot.name}
              </h3>
              <ChevronRight className="text-gray-500 group-hover:text-accent" size={20} />
            </div>
            <p className="text-sm text-gray-500 flex items-start gap-1 mb-4">
              <MapPin size={14} className="mt-0.5 shrink-0" />
              {lot.address}
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="flex items-center gap-1 text-accent">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                {lot.availableCount ?? 0} available
              </span>
              <span className="flex items-center gap-1 text-gray-400">
                <IndianRupee size={14} />
                {formatCurrency(lot.pricePerHour)}/hr
              </span>
              <span className="flex items-center gap-1 text-gray-400">
                <Clock size={14} />
                {lot.operatingHours.open} - {lot.operatingHours.close}
              </span>
            </div>
            {lot.amenities?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {lot.amenities.slice(0, 3).map((a) => (
                  <span
                    key={a}
                    className="text-xs bg-dark border border-dark-border px-2 py-0.5 rounded"
                  >
                    {a}
                  </span>
                ))}
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
