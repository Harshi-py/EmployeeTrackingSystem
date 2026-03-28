const SummaryCards = () => {
  const data = {
    total: 120,
    online: 78,
    offline: 42,
    avg: 6.2
  };

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      
      <div className="bg-white p-4 rounded shadow">
        <h2>Total</h2>
        <p className="text-xl font-bold">{data.total}</p>
      </div>

      <div className="bg-green-100 p-4 rounded shadow">
        <h2>Online</h2>
        <p className="text-xl font-bold">{data.online}</p>
      </div>

      <div className="bg-gray-200 p-4 rounded shadow">
        <h2>Offline</h2>
        <p className="text-xl font-bold">{data.offline}</p>
      </div>

      <div className="bg-blue-100 p-4 rounded shadow">
        <h2>Avg Duration</h2>
        <p className="text-xl font-bold">{data.avg} hrs</p>
      </div>

    </div>
  );
};

export default SummaryCards;