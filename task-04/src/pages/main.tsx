import { useState } from "react";
import SearchBox from "../components/SearchBox";
import NameList from "../components/NameList";
function MainPage() {
  const students: string[] = [
    "Александр Иванов",
    "Мария Петрова",
    "Дмитрий Сидоров",
    "Екатерина Смирнова",
    "Иван Кузнецов",
    "Ольга Васильева",
    "Сергей Попов",
    "Анна Новикова",
    "Павел Фёдоров",
    "Наталья Морозова",
  ];
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredStudents = students.filter((student) =>
    student.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <h1>Список студентов</h1>
      <SearchBox value={searchQuery} onChange={setSearchQuery} />
      <div>Найдено: {filteredStudents.length}</div>
      <NameList names={filteredStudents} />
    </div>
  );
}

export default MainPage;
