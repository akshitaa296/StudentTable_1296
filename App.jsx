import students from './data'

function App() {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Course</th>
          <th>Marks</th>
          <th>Attendance</th>
          <th>Final Status</th>
        </tr>
      </thead>
      <tbody>
        {
          students.map((student)=>(
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.marks}</td>
              <td>{student.course}</td>
              <td>{student.attendance}</td>
              <td>
                {
                  
                }
              </td>
            </tr>
          ))
          //agr yaha pink wale () inn bracet ki jagah {} use kr rhe h toh return ka use krna hoga 
          }
      </tbody>
    </table>
  )
}

export default App