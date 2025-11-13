import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';

function TodoList() {
  const todos = useSelector((state) => state.todos.todos);

  return (
    <div className="space-y-3">
      {todos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No todos yet. Add one above! 📝</p>
        </div>
      ) : (
        todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))
      )}
    </div>
  );
}

export default TodoList;