import { v4 as uuid } from 'uuid';
import { createContext, useReducer } from 'react';

const DUMMY_EXPENSES = [
  {
    id: 'e1',
    description: 'A pair of shoes',
    amount: 10000,
    date: new Date('2021-12-19'),
  },
  {
    id: 'e2',
    description: 'A pair of trouser',
    amount: 5000,
    date: new Date('2021-01-19'),
  },
  {
    id: 'e3',
    description: 'Some bananas',
    amount: 15000,
    date: new Date('2021-12-19'),
  },
  {
    id: 'e4',
    description: 'A book',
    amount: 7000,
    date: new Date('2021-02-19'),
  },
  {
    id: 'e5',
    description: 'Another book',
    amount: 7000,
    date: new Date('2021-02-18'),
  },
];

export const ExpensesContext = createContext({
  expenses: [],
  add: ({ description, amount, date }) => {},
  delete: (id) => {},
  update: (id, { description, amount, date }) => {},
});

const expensesReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      const id = uuid();
      return [{ ...action.payload, id }, ...state];

    case 'UPDATE':
      const expenseId = state.findIndex(
        (expense) => expense.id === action.payload.id,
      );

      if (expenseId < 0) {
        throw new Error('expense not found!');
      }

      const updatingExpense = state[expenseId];

      const updatedExpense = { ...updatingExpense, ...action.payload.data };

      const updatedExpenses = [...state];
      updatedExpenses[expenseId] = updatedExpense;

      return updatedExpenses;

    case 'DELETE':
      return state.filter((expense) => expense.id !== action.payload);

    default:
      return state;
  }
};

const ExpensesContextProvider = ({ children }) => {
  const [expensesState, dispatch] = useReducer(expensesReducer, DUMMY_EXPENSES);

  const addExpense = (expenseData) => {
    dispatch({ type: 'ADD', payload: expenseData });
  };

  const deleteExpense = (id) => {
    dispatch({ type: 'DELETE', payload: id });
  };

  const updateExpense = (id, expenseData) => {
    dispatch({ type: 'UPDATE', payload: { id, data: expenseData } });
  };

  const value = {
    expenses: expensesState,
    addExpense,
    deleteExpense,
    updateExpense,
  };

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
};

export default ExpensesContextProvider;
