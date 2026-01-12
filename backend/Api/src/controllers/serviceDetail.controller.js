import ServiceDetail from "../models/ServiceDetail.js";

export const createService = async (req, res) => {
  try {
    const service = await ServiceDetail.create(req.body);
    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getServiceById = async (req, res) => {
  const service = await ServiceDetail.findById(req.params.id);
  res.json(service);
};
