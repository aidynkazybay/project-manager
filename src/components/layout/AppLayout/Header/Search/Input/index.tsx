// libraries
import {
  type ChangeEvent, type FC, useEffect, useState,
} from 'react';
import { useSearchParams } from 'react-router-dom';
// hooks
import { useDebounce } from 'hooks/useDebounce';
// static
import SearchIcon from 'assets/icons/search.svg?react';

const HeaderSearchInput: FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('search') ?? '';

  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  useEffect(() => {
    const params = new URLSearchParams();

    if (debouncedQuery) {
      params.set('search', debouncedQuery);
    } else {
      params.delete('search');
    }

    setSearchParams(params, { replace: true });
  }, [debouncedQuery, setSearchParams]);

  return (
    <div className="header-search-input-wrapper">
      <input
        className="header-search-input"
        onChange={handleInputChange}
        placeholder="Поиск проекта..."
        value={query}
      />

      <button className="header-search-btn" type="button">
        <SearchIcon className="header-search-btn-icon" />
      </button>
    </div>
  );
};

export default HeaderSearchInput;
