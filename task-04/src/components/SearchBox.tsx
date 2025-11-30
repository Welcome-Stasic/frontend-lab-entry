import { type searchBoxProps } from "../types/names";

const SearchBox = ({ value, onChange }: searchBoxProps) => {
  return (
    <div>
      <label htmlFor="search">Поиск: </label>
      <input
        id="search"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchBox;
