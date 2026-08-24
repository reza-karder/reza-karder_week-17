import { createContext, useContext, useState } from "react";

const DEFAULT_FILTERS = {
	search: "",
	showFavorites: false,
};

const FiltersContext = createContext();

export function useFilters() {
  return useContext(FiltersContext)
}

function FiltersProvider({ children }) {
	const [filters, setFilters] = useState(DEFAULT_FILTERS);

	return (
		<FiltersContext.Provider value={{ filters, setFilters }}>{children}</FiltersContext.Provider>
	);
}

export default FiltersProvider