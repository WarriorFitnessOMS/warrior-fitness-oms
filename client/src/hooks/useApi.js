// Loads data from the backend when a page opens
import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function useApi(url) {
  const [data, setData] = useState(null);

  // Call this again to refresh the data
  function reload() {
    api(url).then(setData);
  }

  useEffect(reload, [url]);

  return [data, reload];
}
