import React, { useState } from "react";
import AddStudent from "./Components/AddStudent";
import StudentList from "./Components/StudentList";

function App() {
  const [refresh, setRefresh] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <>
      <AddStudent
        refresh={() => setRefresh(!refresh)}
        selectedStudent={selectedStudent}
      />

      <StudentList
        refresh={refresh}
        onEdit={(student) => setSelectedStudent(student)}
      />
    </>
  );
}

export default App;