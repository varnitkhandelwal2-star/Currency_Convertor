import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!currency) return;

    setIsLoading(true);
    setError(null); // reset error before new fetch

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((res) => {
        setData(res[currency]);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching currency API:", err);
        setError(err);
        setIsLoading(false);
      });
  }, [currency]);

  return { data, isLoading, error };
}

export default useCurrencyInfo;
