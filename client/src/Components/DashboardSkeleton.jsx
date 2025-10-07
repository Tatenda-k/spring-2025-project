const ArtistSkeleton = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-6 w-full overflow-y-auto ">
      {[...Array(3)].map((_, index) => (
        <div
          key={index}
          className="bg-white p-4 rounded-lg shadow animate-pulse w-64"
        >
          <div className="bg-neutral-200 h-40 rounded-lg mb-4 w-full"></div>
          <div className="h-4 bg-neutral-300 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-neutral-300 rounded w-1/2 mb-2"></div>
          <div className="h-3 bg-neutral-300 rounded w-2/3"></div>
        </div>
      ))}
    </div>
  );
};

export default ArtistSkeleton;
