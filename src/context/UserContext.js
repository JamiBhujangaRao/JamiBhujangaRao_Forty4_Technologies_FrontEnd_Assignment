import React, { createContext, useContext, useReducer, useCallback } from 'react';
import axios from 'axios';

const UserContext = createContext();

// Action types
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_USERS: 'SET_USERS',
  SET_ERROR: 'SET_ERROR',
  ADD_USER: 'ADD_USER',
  SET_SEARCH_TERM: 'SET_SEARCH_TERM'
};

// Initial state
const initialState = {
  users: [],
  loading: true,
  error: null,
  searchTerm: ''
};

// Reducer function
function userReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload, error: null };
    
    case ACTIONS.SET_USERS:
      return { ...state, users: action.payload, loading: false };
    
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    case ACTIONS.ADD_USER:
      return { ...state, users: [...state.users, action.payload] };
    
    case ACTIONS.SET_SEARCH_TERM:
      return { ...state, searchTerm: action.payload };
    
    default:
      return state;
  }
}

// Context provider component
export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  // Fetch users from API
  const fetchUsers = useCallback(async () => {
    try {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true });
      
      const response = await axios.get('https://jsonplaceholder.typicode.com/users', {
        timeout: 10000 // 10 second timeout
      });
      
      // Transform the data to include company name
      const usersWithCompany = response.data.map(user => ({
        ...user,
        companyName: user.company.name
      }));
      
      dispatch({ type: ACTIONS.SET_USERS, payload: usersWithCompany });
    } catch (error) {
      console.error('Error fetching users:', error);
      // Set some fallback data for demo purposes
      const fallbackUsers = [
        {
          id: 1,
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '555-0123',
          website: 'johndoe.com',
          companyName: 'Demo Company',
          address: {
            street: '123 Main St',
            suite: 'Apt 1',
            city: 'Demo City',
            zipcode: '12345',
            geo: { lat: '40.7128', lng: '-74.0060' }
          },
          company: {
            name: 'Demo Company',
            catchPhrase: 'Demo catchphrase',
            bs: 'Demo business'
          }
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
          phone: '555-0456',
          website: 'janesmith.com',
          companyName: 'Another Company',
          address: {
            street: '456 Oak Ave',
            suite: 'Suite 2',
            city: 'Another City',
            zipcode: '67890',
            geo: { lat: '34.0522', lng: '-118.2437' }
          },
          company: {
            name: 'Another Company',
            catchPhrase: 'Another catchphrase',
            bs: 'Another business'
          }
        }
      ];
      
      dispatch({ type: ACTIONS.SET_USERS, payload: fallbackUsers });
    }
  }, []);

  // Add new user
  const addUser = useCallback((userData) => {
    const newUser = {
      id: Date.now(), // Simple ID generation for demo
      ...userData,
      companyName: userData.companyName || 'Unknown Company',
      address: {
        street: userData.street || '',
        suite: userData.suite || '',
        city: userData.city || '',
        zipcode: userData.zipcode || '',
        geo: {
          lat: userData.lat || '0',
          lng: userData.lng || '0'
        }
      }
    };
    
    dispatch({ type: ACTIONS.ADD_USER, payload: newUser });
  }, []);

  // Set search term
  const setSearchTerm = useCallback((term) => {
    dispatch({ type: ACTIONS.SET_SEARCH_TERM, payload: term });
  }, []);

  // Get filtered users
  const getFilteredUsers = useCallback(() => {
    if (!state.searchTerm) return state.users;
    
    return state.users.filter(user =>
      user.name.toLowerCase().includes(state.searchTerm.toLowerCase())
    );
  }, [state.users, state.searchTerm]);

  const value = {
    ...state,
    fetchUsers,
    addUser,
    setSearchTerm,
    getFilteredUsers
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

// Custom hook to use the context
export function useUsers() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
}
