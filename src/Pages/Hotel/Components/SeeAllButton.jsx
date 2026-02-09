export default function SeeAllButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border border-teal-500 text-teal-500 px-4 py-2 rounded-lg flex "
    >
      See All
    </button>
  );
}
