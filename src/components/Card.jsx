import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo as deleteTodoAction } from "../features/todo/todoSlice";
import {addEditTodo} from '../features/todo/todoSlice'
const TodoCard = ({ id, title, description }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [todoId, setTodoId] = useState(0);
  const [editTitle, setEditTitle] = useState(title);
  const [editDescription, setEditDescription] = useState(description);

  const dispatch = useDispatch();

  const deleteTodo = (id) => {
    //debugger;
    dispatch(deleteTodoAction({ id }));
  };

  const openEditModal = (givenId) => {
    //debugger;
    setIsEditModalOpen(true);
    setTodoId(givenId);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    // setIsEditModalOpen(false);
    setEditTitle("");
    setEditDescription("");
  };

  const handleEditSubmit = (id) => {
    debugger;
    console.log(id);
    if (title && description) {
      dispatch(addEditTodo({id : todoId, title : editTitle, description : editDescription }));
      closeEditModal();
    }
  };

  return (
    <div className="w-sm p-4 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
        {description}
      </p>
      <div className="flex justify-end mt-4 space-x-2">
        <button
          id={`edit-${id}`}
          onClick={() => openEditModal(id)}
          className="px-3 py-1 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          Edit
        </button>        
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-1/3">
              <div className="text-black mt-2" >
                <label
                  className="block text-black font-medium mb-2"
                  htmlFor="title"
                >
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 mb-4 border border-gray-300 rounded"
                  required
                />
                <label
                  className="block text-black font-medium mb-2"
                  htmlFor="description"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3 py-2 mb-4 border border-gray-300 rounded"
                  required
                />
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={closeEditModal}
                    className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    onClick={()=>{handleEditSubmit(id)}}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        <button
          id={`delete-${id}`}
          onClick={() => deleteTodo(id)}
          className="px-3 py-1 text-sm text-white bg-red-600 rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoCard;
