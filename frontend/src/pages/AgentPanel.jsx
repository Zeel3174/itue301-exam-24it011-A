
function AgentPanel() {
  const parcels = [
    {
      trackingId: "SP101",
      destinationCity: "Surat",
      status: "booked"
    },
    {
      trackingId: "SP102",
      destinationCity: "Mumbai",
      status: "in-transit"
    },
    {
      trackingId: "SP103",
      destinationCity: "Ahmedabad",
      status: "delivered"
    }
  ];

  return (
    <div className="page-container">
      <h2>Agent Panel</h2>

      <h3>Parcel Management</h3>

      <table>
        <thead>
          <tr>
            <th>Tracking ID</th>
            <th>Destination</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {parcels.map((parcel) => (
            <tr key={parcel.trackingId}>
              <td>{parcel.trackingId}</td>
              <td>{parcel.destinationCity}</td>
              <td>{parcel.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AgentPanel;
