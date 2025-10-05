const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg sticky top-20">
      <h3 className="text-2xl font-semibold">${price}/night</h3>

      <div className="mt-4">
        <label className="block font-medium text-gray-600">Check-in</label>
        <input type="date" className="border p-2 w-full rounded-md mt-1" />
      </div>

      <div className="mt-4">
        <label className="block font-medium text-gray-600">Check-out</label>
        <input type="date" className="border p-2 w-full rounded-md mt-1" />
      </div>

      <div className="mt-4 text-gray-700">
        <p>
          Total payment: <strong>${price * 7}</strong>
        </p>
      </div>

      <button className="mt-6 bg-green-500 text-white w-full py-3 rounded-md font-semibold hover:bg-green-600 transition">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;
