import { createSlice } from "@reduxjs/toolkit";
import Card from "../../components/Card";

const initialState = {
  cards: [
    { id: 1, title: "Learn Redux", description: "jhbjksdsbjkcjhbbjhsdfjhd" },
    {
      id: 2,
      title: "Build a project",
      description: "jhbjksdsbjkcjhbbjhsdfjhd",
    },
  ],
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addEditTodo: (state, action) => {
      if (action.payload.id == 0) {
        const newCard = {
          id: Date.now(),
          title: action.payload.title,
          description: action.payload.description,
        };
        state.cards.push(newCard);
      } else {
       debugger;
       console.log(action.payload)
        const cardToEdit =state.cards.find(
          (card) => card.id === action.payload.id
        );
        console.log(JSON.parse(JSON.stringify(cardToEdit)))
        if (cardToEdit) {
          cardToEdit.title = action.payload.title;
          cardToEdit.description = action.payload.description;
        }
      }
    },
    deleteTodo: (state, action) => {
      state.cards = state.cards.filter((item) => item.id !== action.payload.id);
    },
  },
});

export const { addEditTodo, deleteTodo } = todoSlice.actions;

export default todoSlice.reducer;
