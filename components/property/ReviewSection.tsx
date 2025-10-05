const ReviewSection: React.FC<{ reviews: any[] }> = ({ reviews }) => {
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-semibold mb-4">Reviews</h3>
      {reviews.map((review, index) => (
        <div
          key={index}
          className="border-b border-gray-300 pb-4 mb-4 flex items-start"
        >
          <img
            src={review.avatar}
            alt={review.name}
            className="w-12 h-12 rounded-full mr-4"
          />
          <div>
            <p className="font-bold">{review.name}</p>
            <p className="text-yellow-500 text-sm">{review.rating} ⭐</p>
            <p className="text-gray-700">{review.comment}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReviewSection;
