// ServiceDetail.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const ServiceDetail = () => {
  const [service, setService] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8000/api/service-details/1/")
      .then(res => setService(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!service) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{service.title}</h1>
      <img
        src={service.image}
        alt={service.title}
        className="w-full h-64 object-cover rounded mb-4"
      />
      <p className="text-lg">{service.description}</p>
    </div>
  );
};

export default ServiceDetail;
