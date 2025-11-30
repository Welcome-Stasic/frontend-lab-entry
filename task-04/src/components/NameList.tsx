import { type nameListProps } from "../types/names";

const NameList = ({ names }: nameListProps) => {
  if (names.length === 0) {
    return <div>Пусто</div>;
  }

  return (
    <ul>
      {names.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
  );
};
export default NameList;
