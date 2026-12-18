// Sends a simple error message if something goes wrong
export default function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ message: "Something went wrong" });
}
