import { useState, useEffect } from "react";
import { authClient, client } from "../utility/client";


const useGetApi = (url, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true; 
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await authClient.get(url);
        if (isMounted) setData(response.data);
      } catch (err) {
        if (isMounted)
          setError(err.response?.data || { message: "Something went wrong" });
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, dependencies); 

  return { data, loading, error };
};

export default useGetApi;
