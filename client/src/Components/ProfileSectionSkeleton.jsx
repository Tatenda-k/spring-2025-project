const ProfileSectionSkeleton = () => {
  return (
    <div id="profile-section" className="bg-gray-800 rounded-lg shadow-sm p-6 mb-8 animate-pulse">
      <div className="flex justify-between items-center mb-6">
        {/* Title placeholder */}
        <div className="h-6 bg-gray-300 rounded w-1/3"></div>
        {/* Edit button placeholder */}
        <div className="h-6 bg-gray-300 rounded w-8"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            {/* Profile image placeholder */}
            <div className="w-32 h-32 bg-gray-300 rounded-full"></div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-neutral-700">Name</label>
              {/* Name text placeholder */}
              <div className="mt-1 h-4 bg-gray-300 rounded w-24"></div>
            </div>
            <div>
              <label className="block text-sm text-neutral-700">Email</label>
              {/* Email text placeholder */}
              <div className="mt-1 h-4 bg-gray-300 rounded w-32"></div>
            </div>
          </div>
        </div>
        {/* Right Column */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-neutral-700">Location</label>
            {/* Location text placeholder */}
            <div className="mt-1 h-4 bg-gray-300 rounded w-28"></div>
          </div>
          <div>
            <label className="block text-sm text-neutral-700">Biography</label>
            {/* Biography text placeholder */}
            <div className="mt-1 h-4 bg-gray-300 rounded w-full"></div>
          </div>
          <div>
            <label className="block text-sm text-neutral-700">Genres</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {/* Genre tag placeholders */}
              <div className="px-3 py-1 bg-gray-300 rounded-full text-sm w-16"></div>
              <div className="px-3 py-1 bg-gray-300 rounded-full text-sm w-16"></div>
              <div className="px-3 py-1 bg-gray-300 rounded-full text-sm w-16"></div>
              {/* Plus button placeholder */}
              <div className="h-6 w-6 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSectionSkeleton;
