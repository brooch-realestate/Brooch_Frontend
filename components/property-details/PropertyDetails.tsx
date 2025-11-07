'use client';

interface PropertyDetailsProps {
  propertyType: string;
  furnishing: string;
  costPerSqFt: number;
  currency: string;
  developer: string;
  saleOrRent: string;
  listingDate: string;
  floorSize: number;
  floorSizeUnit: string;
  totalUnits: number;
  tenant: string;
  top: string;
  tenure: string;
  listingId: string;
}

export default function PropertyDetails({
  propertyType,
  furnishing,
  costPerSqFt,
  currency,
  developer,
  saleOrRent,
  listingDate,
  floorSize,
  floorSizeUnit,
  totalUnits,
  tenant,
  top,
  tenure,
  listingId,
}: PropertyDetailsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getCurrencySymbol = (curr: string) => {
    return curr === 'NGN' ? '₦' : '$';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
        {/* Property type */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Property type</p>
          <p className="text-base font-medium text-gray-900">{propertyType}</p>
        </div>

        {/* Furnishing */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Furnishing</p>
          <p className="text-base font-medium text-gray-900">{furnishing}</p>
        </div>

        {/* Cost per square foot */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Cost per square foot</p>
          <p className="text-base font-medium text-gray-900">
            {getCurrencySymbol(currency)}
            {formatCurrency(costPerSqFt)} psf
          </p>
        </div>

        {/* Developer */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Developer</p>
          <p className="text-base font-medium text-gray-900">{developer}</p>
        </div>

        {/* For Sale or Rent */}
        <div>
          <p className="text-sm text-gray-500 mb-1">For Sale or Rent</p>
          <p className="text-base font-medium text-gray-900">{saleOrRent}</p>
        </div>

        {/* Listing date */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Listing date</p>
          <p className="text-base font-medium text-gray-900">{listingDate}</p>
        </div>

        {/* Floor Size */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Floor Size</p>
          <p className="text-base font-medium text-gray-900">
            {formatCurrency(floorSize)} {floorSizeUnit}
          </p>
        </div>

        {/* Total units */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Total units</p>
          <p className="text-base font-medium text-gray-900">{totalUnits}</p>
        </div>

        {/* Tenant */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Tenant</p>
          <p className="text-base font-medium text-gray-900">{tenant}</p>
        </div>

        {/* TOP */}
        <div>
          <p className="text-sm text-gray-500 mb-1">TOP</p>
          <p className="text-base font-medium text-gray-900">{top}</p>
        </div>

        {/* Tenure */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Tenure</p>
          <p className="text-base font-medium text-gray-900">{tenure}</p>
        </div>

        {/* Listing ID */}
        <div>
          <p className="text-sm text-gray-500 mb-1">Listing ID</p>
          <p className="text-base font-medium text-gray-900">{listingId}</p>
        </div>
      </div>
    </div>
  );
}
