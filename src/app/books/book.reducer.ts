import { createReducer, on } from "@ngrx/store";
import { AddBook, RemoveBook, AddBookFailure, AddBookSuccess } from "./book.actions";
import { Book } from "../models/book";

// reducers always need initial state
export const initialState: Book[] =[];

export const BookReducer = createReducer(
    initialState,
    on(AddBook, (state) => {return state}), // listening actions and copying array from current state to new state
    on(AddBookSuccess, (state, {id,title,author}) => [...state,{id,title,author}]), // listening actions and copying array from current state to new state
    on(AddBookFailure,(state,{error})=> {
            console.log(error);
            return state;
    }),

    on(RemoveBook,(state,{bookId}) => state.filter(book => book.id !== bookId))
);