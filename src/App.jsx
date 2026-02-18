import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addEditTodo } from "./features/todo/todoSlice";
import Card from "./components/Card";
import "./App.css";

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const count = useSelector((state) => state.counter.value);
  const todoCards = useSelector((state) => state.todoCards.cards);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      dispatch(addEditTodo({ id: 0, title, description }));
      closeModal();
    }
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setTitle("");
    setDescription("");
  };

  // Load Google Translate Script
  useEffect(() => {
    const addScript = document.createElement("script");
    addScript.setAttribute(
      "src",
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    );
    document.body.appendChild(addScript);

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          autoDisplay: false,
          includedLanguages:
            "hi,bn,te,mr,ta,gu,kn,ml,pa,or,as,ur,mni,kok,doi,ne,sd,ks,sa,bh,mai,brx,sat,myi,en", // Indian languages
        },
        "google_translate_element"
      );
    };
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto p-4 bg-white rounded-lg shadow-md dark:bg-gray-900">
      {/* Google Translate Widget */}
      <div className="mb-4">
        <div id="google_translate_element"></div>
      </div>

      {/* Todo Section */}
      <section className="w-full">
        <div className="flex items-center justify-between gap-10 mb-4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Todo Cards</h2>
          <button
            onClick={openModal}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            Add Todo
          </button>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
              <h2 className="text-black font-semibold text-lg mb-2">Add Todo</h2>
              <form onSubmit={handleSubmit} className="text-black">
                <label className="block text-black font-medium mb-1" htmlFor="title">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 mb-4 border border-gray-300 rounded"
                  required
                />
                <label className="block text-black font-medium mb-1" htmlFor="description">
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 mb-4 border border-gray-300 rounded"
                  required
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Cards */}
        <div className="flex flex-wrap items-center justify-start gap-6">
          {todoCards.map((card) => (
            <Card
              key={card.id}
              id={card.id}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default App;
