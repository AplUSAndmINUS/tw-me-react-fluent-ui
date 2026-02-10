---
title: "Mastering Zustand for State Management in React"
slug: "zustand-state-management"
description: "Learn how to use Zustand for simple, scalable state management in React applications"
author: "Terence Waters"
authorSlug: "terence-waters"
category: "State Management"
status: "Published"
publishDate: "2024-02-05T00:00:00Z"
lastModified: "2024-02-05T00:00:00Z"
tags:
  - Zustand
  - React
  - State Management
  - JavaScript
featuredImage: "/assets/images/Portfolio1280x1815.jpg"
readTime: 12
---

# Mastering Zustand for State Management in React

Zustand is a small, fast, and scalable state management solution for React. Unlike Redux, it requires minimal boilerplate and provides an intuitive API. Let's explore how to use Zustand effectively.

## Why Zustand?

Zustand offers several advantages:

- **Minimal Boilerplate**: Less code than Redux or MobX
- **TypeScript Support**: First-class TypeScript integration
- **No Context Provider**: Works without wrapping your app
- **Devtools Integration**: Built-in support for Redux DevTools
- **Middleware Support**: Persist, immer, and custom middleware
- **Small Bundle**: Only ~1KB gzipped

## Getting Started

Install Zustand:

```bash
npm install zustand
```

## Basic Store

Create your first store:

```typescript
import { create } from 'zustand';

interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));
```

Using the store in components:

```typescript
function Counter() {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

## Advanced Patterns

### Async Actions

Handle async operations:

```typescript
import { create } from 'zustand';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  fetchUsers: () => Promise<void>;
  addUser: (user: Omit<User, 'id'>) => Promise<void>;
  deleteUser: (id: number) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  loading: false,
  error: null,

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/users');
      const users = await response.json();
      set({ users, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch users',
        loading: false 
      });
    }
  },

  addUser: async (userData) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const newUser = await response.json();
      set((state) => ({ 
        users: [...state.users, newUser],
        loading: false 
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to add user',
        loading: false 
      });
    }
  },

  deleteUser: async (id) => {
    set({ loading: true, error: null });
    try {
      await fetch(`/api/users/${id}`, { method: 'DELETE' });
      set((state) => ({
        users: state.users.filter((user) => user.id !== id),
        loading: false,
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to delete user',
        loading: false 
      });
    }
  },
}));
```

### Middleware: Persist

Persist state to localStorage:

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  theme: 'light' | 'dark';
  language: string;
  notifications: boolean;
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (language: string) => void;
  toggleNotifications: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      language: 'en',
      notifications: true,
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
      toggleNotifications: () => 
        set((state) => ({ notifications: !state.notifications })),
    }),
    {
      name: 'app-settings',
    }
  )
);
```

### Middleware: DevTools

Enable Redux DevTools:

```typescript
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface TodoState {
  todos: Array<{ id: number; text: string; completed: boolean }>;
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

export const useTodoStore = create<TodoState>()(
  devtools(
    (set) => ({
      todos: [],
      addTodo: (text) =>
        set((state) => ({
          todos: [
            ...state.todos,
            { id: Date.now(), text, completed: false },
          ],
        })),
      toggleTodo: (id) =>
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        })),
      deleteTodo: (id) =>
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        })),
    }),
    { name: 'TodoStore' }
  )
);
```

### Combining Middleware

Use multiple middleware together:

```typescript
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface AppState {
  user: User | null;
  preferences: UserPreferences;
  setUser: (user: User) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        preferences: {
          theme: 'light',
          fontSize: 'medium',
          animations: true,
        },
        setUser: (user) => set({ user }),
        updatePreferences: (preferences) =>
          set((state) => ({
            preferences: { ...state.preferences, ...preferences },
          })),
      }),
      { name: 'app-storage' }
    ),
    { name: 'AppStore' }
  )
);
```

## Selectors

Optimize re-renders with selectors:

```typescript
// Component re-renders only when count changes
function CountDisplay() {
  const count = useCounterStore((state) => state.count);
  return <div>Count: {count}</div>;
}

// Component re-renders only when increment changes (never, since it's stable)
function Controls() {
  const increment = useCounterStore((state) => state.increment);
  return <button onClick={increment}>Increment</button>;
}
```

### Shallow Equality

Use shallow for multiple selections:

```typescript
import { shallow } from 'zustand/shallow';

function UserProfile() {
  const { user, loading } = useUserStore(
    (state) => ({ user: state.user, loading: state.loading }),
    shallow
  );

  if (loading) return <div>Loading...</div>;
  return <div>{user?.name}</div>;
}
```

## Slices Pattern

Organize large stores into slices:

```typescript
interface AuthSlice {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
}

const createAuthSlice = (set: SetState): AuthSlice => ({
  user: null,
  isAuthenticated: false,
  login: async (credentials) => {
    const user = await authApi.login(credentials);
    set({ user, isAuthenticated: true });
  },
  logout: () => set({ user: null, isAuthenticated: false }),
});

interface CartSlice {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
}

const createCartSlice = (set: SetState): CartSlice => ({
  items: [],
  addItem: (item) => set((state) => ({ 
    items: [...state.items, item] 
  })),
  removeItem: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id),
  })),
  clearCart: () => set({ items: [] }),
});

// Combine slices
export const useStore = create<AuthSlice & CartSlice>((set) => ({
  ...createAuthSlice(set),
  ...createCartSlice(set),
}));
```

## Testing

Test Zustand stores easily:

```typescript
import { renderHook, act } from '@testing-library/react';
import { useCounterStore } from './counterStore';

describe('Counter Store', () => {
  it('should increment count', () => {
    const { result } = renderHook(() => useCounterStore());

    expect(result.current.count).toBe(0);

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });

  it('should reset count', () => {
    const { result } = renderHook(() => useCounterStore());

    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.reset();
    });

    expect(result.current.count).toBe(0);
  });
});
```

## Best Practices

1. **Keep stores focused**: One store per domain/feature
2. **Use TypeScript**: Full type safety prevents errors
3. **Avoid unnecessary re-renders**: Use selectors wisely
4. **Combine with React Query**: For server state management
5. **Use middleware**: Leverage devtools and persist
6. **Test your stores**: Write unit tests for store logic

## Conclusion

Zustand provides a simple yet powerful solution for state management in React. Its minimal API and excellent TypeScript support make it an ideal choice for modern React applications.

Start simple, and add complexity only when needed!
