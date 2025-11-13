import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTodo, toggleTodo, editTodo } from '../store/todoSlice';
import Swal from 'sweetalert2';

function TodoItem({ todo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const dispatch = useDispatch();

  const handleDelete = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#8b5cf6',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteTodo(todo.id));
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Todo has been deleted.',
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  };

  const handleEdit = () => {
    if (editText.trim() === '') {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Todo cannot be empty!',
        confirmButtonColor: '#8b5cf6'
      });
      return;
    }
    dispatch(editTodo({ id: todo.id, text: editText }));
    setIsEditing(false);
    Swal.fire({
      icon: 'success',
      title: 'Updated!',
      timer: 1500,
      showConfirmButton: false
    });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-purple-500">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch(toggleTodo(todo.id))}
          className="w-5 h-5 text-purple-500 rounded focus:ring-2 focus:ring-purple-400 cursor-pointer"
        />
        
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 px-3 py-1 border-2 border-purple-300 rounded focus:outline-none focus:border-purple-500"
            autoFocus
          />
        ) : (
          <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {todo.text}
          </span>
        )}

        <div className="flex gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleEdit}
                className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors text-sm"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm"
              >
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default TodoItem;