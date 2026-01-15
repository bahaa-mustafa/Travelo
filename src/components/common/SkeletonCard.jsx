function SkeletonCard({ className = "" }) {
  return (
    <div className={`w-full h-[35vh] bg-gray-200 rounded-xl animate-pulse mb-3 ${className}`}></div>
  )
}

export default SkeletonCard
