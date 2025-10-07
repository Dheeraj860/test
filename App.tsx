import { useEffect, useState } from 'react';

interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}


const App = () => {
  const [tasks,setTasks]= useState<Todo[]>([]);
  const getData = async ()=>{
      const res= await fetch("https://dummyjson.com/todos");
      const data=await res.json();
      setTasks(data.todos);
      console.log(data);
   }
  useEffect(()=> {
   getData();
  },[]);
  
  return(
    <div>
      <table border={1}cellPadding={8} style={{margin:'40px',borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Todo</th>
            <th>Completed</th>
            <th>User ID</th>
          </tr>
        </thead>
      <tbody>
      {
        tasks.map((val)=>(
          <tr key={val.id}>
              <td>{val.id}</td>
              <td>{val.todo}</td>
              <td>{val.completed ? "Yes" : "No"}</td>
              <td>{val.userId}</td>
            </tr>
        ))
      }
      </tbody>
      </table>
    </div>
  )
}

export default App;
