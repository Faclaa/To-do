import { useState, useRef, useEffect } from "react";
import "./Todo.css";
import { TfiCheckBox } from "react-icons/tfi";
import { MdDelete } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";

function Todo() {
    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState([]);
    const [editId, setEditId] = useState(0);
    function addTodo() {
        if (todo != "") {
            setTodos([...todos, { list: todo, id: Date.now(), status: false }]);
            setTodo("");
      }
      if (editId) {
        const editTo = todos.find((element) => element.id === editId);
        const updateTo = todos.map((mapele) => mapele.id === editTo.id
          ? (mapele= { ...mapele, list: todo })
          : (mapele))
          setTodos(updateTo)
          setEditId(0)
        
          

      }
    }

    function handleSubmit(event) {
        event.preventDefault();
    }

    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    });

    function deleteFun(id) {
       let del= todos.filter((element) => 
           element.id !== id
       );
        setTodos(del);
        
    }

    function completed(id) {
       let comp= todos.map((element) => {
            if (element.id === id) {
              return  {...element,status:!element.status}
            }
            return element;
       })
        setTodos(comp);
    }
    function edit(id) {
        let ed = todos.find((element) => 
        (element.id === id) 
        )
        setTodo(ed.list);
        setEditId(ed.id);
    }

  return (
    <div className="container">
      <h1>TO-DO APP</h1>
      <form className="form-group" onSubmit={handleSubmit}>
        <input
                  type="text"
                  placeholder="enter your text"
                  className="todo-input"
                  value={todo} onChange={(event)=>setTodo(event.target.value)} ref={inputRef}/>
              <button onClick={addTodo}>{editId ? "EDIT" : "ADD"}</button>
      </form>
      <div className='list'>
        <ul>
                  {todos.map((element) => {
                      return (
                        <li className="list-items">
                          <div className="list-item-list" id={element.status?"list-items":""}>{element.list} </div>
                          <span>
                                  <TfiCheckBox
                                      className="list-item-icons"
                                      id="complete"
                                      title="completed" onClick={() => completed(element.id)}
                                
                             />
                            <MdModeEdit className="list-item-icons" id="edit" title="edit" onClick={()=>edit(element.id)} />
                                  <MdDelete className="list-item-icons" id="delete" title="delete" onClick={() => deleteFun(element.id)} />
                          </span>
                        </li>
                      );
            })}
                 
                 
        </ul>
      </div>
    </div>
  );
}

export default Todo;
