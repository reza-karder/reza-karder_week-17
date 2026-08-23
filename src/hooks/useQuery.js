import { useEffect, useState } from "react";

function useQuery(initialState, queryFn) {
	const [status, setStatus] = useState("loading");
	const [data, setData] = useState(initialState);

	useEffect(() => {
		(async () => {
			try {
				const res = await queryFn();
				const json = await res.json();
				setData(json);
        setStatus("sucess")
			} catch {
        setStatus("failed")
      }
		})();
	}, []);

  return {data, status, setData, setStatus}
}

export default useQuery