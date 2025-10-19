import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
  age: number;
  joinDate: string;
  country: string;
}

type SortDirection = 'asc' | 'desc';

interface UsersState {
  users: User[];
  sortBy: keyof User | null;
  sortDirection: SortDirection;
  filters: Partial<Record<keyof User, string>>;
  currentPage: number;
  pageSize: number;
}

const initialState: UsersState = {
  users: [],
  sortBy: null,
  sortDirection: 'asc',
  filters: {},
  currentPage: 1,
  pageSize: 5,
};

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
    },
    sortUsers: (state, action: PayloadAction<keyof User>) => {
      const sortBy = action.payload;
      if (state.sortBy === sortBy) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortBy = sortBy;
        state.sortDirection = 'asc';
      }

      state.users.sort((a, b) => {
        if (a[sortBy] < b[sortBy]) {
          return state.sortDirection === 'asc' ? -1 : 1;
        }
        if (a[sortBy] > b[sortBy]) {
          return state.sortDirection === 'asc' ? 1 : -1;
        }
        return 0;
      });
      state.currentPage = 1;
    },
    setFilter: (state, action: PayloadAction<{ column: keyof User; value: string }>) => {
      state.filters[action.payload.column] = action.payload.value;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  },
});

export const { setUsers, sortUsers, setFilter, setCurrentPage } = usersSlice.actions;

export const selectUsers = (state: RootState) => state.users.users;
export const selectSortBy = (state: RootState) => state.users.sortBy;
export const selectSortDirection = (state: RootState) => state.users.sortDirection;

export const selectFilters = (state: RootState) => state.users.filters;

export const selectCurrentPage = (state: RootState) => state.users.currentPage;
export const selectPageSize = (state: RootState) => state.users.pageSize;

export const selectFilteredUsers = createSelector(
  [selectUsers, selectFilters],
  (users, filters) => {
    if (Object.keys(filters).length === 0) {
      return users;
    }

    return users.filter((user) => {
      return Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        return String(user[key as keyof User])
          .toLowerCase()
          .includes(value.toLowerCase());
      });
    });
  }
);

export const selectTotalUsers = createSelector(
  [selectFilteredUsers],
  (filteredUsers) => filteredUsers.length
);

export const selectPaginatedUsers = createSelector(
  [selectFilteredUsers, selectCurrentPage, selectPageSize],
  (filteredUsers, currentPage, pageSize) => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filteredUsers.slice(startIndex, endIndex);
  }
);


