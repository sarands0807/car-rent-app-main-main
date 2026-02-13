import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CancellationList = () => {
  const [cancellations, setCancellations] = useState([]);

  useEffect(() => {
    const fetchCancellations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/cancellations');
        setCancellations(res.data);
      } catch (err) {
        setCancellations([]);
      }
    };
    fetchCancellations();
  }, []);

  return (
    <div className="cancellation-list">
      <h2>Cancellation Records</h2>
      {cancellations.length === 0 ? (
        <p>No cancellations found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Cancel ID</th>
              <th>Date</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {cancellations.map((cancel) => (
              <tr key={cancel.id}>
                <td>{cancel.id}</td>
                <td>{cancel.date}</td>
                <td>{cancel.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CancellationList;
