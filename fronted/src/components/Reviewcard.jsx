export default function ReviewCard({ review }) {
  return (
    <div className="bg-white text-brandDark rounded-lg p-4 shadow-lg border border-brandGold">
      <p className="font-bold text-lg">{review.author || review.user?.name}</p>
      <p className="text-yellow-500">⭐ {review.rating}</p>
      <p className="my-2">{review.text}</p>
      <p className="text-xs text-gray-500">
        {new Date(review.created_at).toLocaleString()}
      </p>
    </div>
  );
}
