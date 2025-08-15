import { useState, type FormEvent } from 'react'
import React from 'react'
 type Todo={
  id:number,
  title:string,
  description:string
 }
function App() {
  const [count, setCount] = useState<number>(0)
    const[title,setTitle]=useState<string>('');
    const[description,setDescription]=useState<string>('');
    const[todos,setTodos]=useState<Todo[]>([]);
    const [yes,setYes]=useState<boolean>(false);
    const[no,setNo]=useState<boolean>(false);
    function handleYesChange(){
      setYes(true);
      setNo(false);
    }
    function handleNoChange(){
      setYes(false);
      setNo(true);
    }
    function handlesubmit(e:FormEvent<HTMLButtonElement>){
      e.preventDefault();
      if(description?.trim()=='' || title?.trim()==''){
         alert("enter something")
         return;
      }
      const newTodo: Todo = {
      id: Date.now(),
      title,
      description,
    }
    setTodos([...todos,newTodo]);
    setTitle('')
    setDescription('')
    }
  return (
    <>
    <form>
      <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)}/>
      <br />
      <br />
      <br />
       <input type="text" value={description} onChange={(e)=>setDescription(e.target.value)}/>
       <br />
       <br />
       <br />
       <button onClick={handlesubmit}>submit</button>
    </form>
    <br />
    <br />
       <Button Count={count} SetCount={setCount}></Button>
       <div>
        <h1>Show todos</h1>
       <ul>
        {todos.map((todo)=>(
           <li key={todo.id}>
              <h3>{todo.title}</h3>
              <p>{todo.description}</p>
            </li>
        ))}
       </ul>
       </div>
       <br />
    <br />
        <div>
      <label>
        <input
          type="checkbox"
          checked={yes}
          onChange={handleYesChange}
        />
        Yes
      </label>

      <label style={{ marginLeft: "20px" }}>
        <input
          type="checkbox"
          checked={no}
          onChange={handleNoChange}
        />
        No
      </label>
    </div>
    </>
  )
}
type ButtonProps = {
  Count: number,
  SetCount: React.Dispatch<React.SetStateAction<number>>
}

function Button({ Count, SetCount }: ButtonProps) {
  console.log("Child button rendered") // for debug
  return (
    <div>
      <button onClick={() => SetCount(prev => prev + 1)}>
        Count is {Count}
      </button>
    </div>
  )
}

export default App
