import Service from "../model/Service.js";

export const serviceController = async (req, res) => {
  try {
    const services = await Service.find().lean();
    return res.status(200).json(services);
  } catch (error) {
    console.error("Service Fetch Error:", error);
    return res.status(500).json({
      message: "Failed to fetch services",
    });
  }
};
