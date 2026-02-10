---
title: "TypeScript Best Practices for React Development"
slug: "typescript-best-practices"
description: "Learn essential TypeScript patterns and best practices for building robust React applications"
author: "Terence Waters"
authorSlug: "terence-waters"
category: "TypeScript"
status: "Published"
publishDate: "2024-02-08T00:00:00Z"
lastModified: "2024-02-08T00:00:00Z"
tags:
  - TypeScript
  - React
  - Best Practices
  - Programming
featuredImage: "/assets/images/Portfolio1280x1815.jpg"
readTime: 10
---

# TypeScript Best Practices for React Development

TypeScript has become the de facto standard for building scalable React applications. This guide covers essential patterns and best practices to help you write better TypeScript code.

## Why TypeScript?

TypeScript provides:

- **Type Safety**: Catch errors at compile time
- **Better IDE Support**: Intelligent code completion
- **Refactoring Confidence**: Safely rename and restructure code
- **Documentation**: Types serve as inline documentation
- **Scalability**: Easier to maintain large codebases

## Type Definitions

### Component Props

Always define clear prop types:

```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
  disabled = false,
  icon
}) => {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`btn btn-${variant}`}
    >
      {icon && <span className="icon">{icon}</span>}
      {label}
    </button>
  );
};
```

### State Types

Use proper types for state management:

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  selectedUser: User | null;
}

const [userState, setUserState] = useState<UserState>({
  users: [],
  loading: false,
  error: null,
  selectedUser: null
});
```

## Advanced Patterns

### Generic Components

Create reusable generic components:

```typescript
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map(item => (
        <li key={keyExtractor(item)}>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}

// Usage
<List
  items={users}
  renderItem={user => <UserCard user={user} />}
  keyExtractor={user => user.id}
/>
```

### Discriminated Unions

Handle different states elegantly:

```typescript
type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };

interface DataFetcherProps<T> {
  state: RequestState<T>;
  render: (data: T) => React.ReactNode;
}

function DataFetcher<T>({ state, render }: DataFetcherProps<T>) {
  switch (state.status) {
    case 'idle':
      return <div>Ready to load data</div>;
    case 'loading':
      return <div>Loading...</div>;
    case 'success':
      return <>{render(state.data)}</>;
    case 'error':
      return <div>Error: {state.error}</div>;
  }
}
```

### Utility Types

Leverage TypeScript's built-in utility types:

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

// Partial - all properties optional
type PartialUser = Partial<User>;

// Pick - select specific properties
type UserPreview = Pick<User, 'id' | 'name'>;

// Omit - exclude specific properties
type UserWithoutPassword = Omit<User, 'password'>;

// Readonly - make all properties readonly
type ReadonlyUser = Readonly<User>;

// Record - create object type
type UserRoles = Record<number, 'admin' | 'user'>;
```

## API Integration

### Type-Safe API Calls

Define clear types for API responses:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  pagination?: {
    page: number;
    totalPages: number;
    totalCount: number;
  };
}

async function fetchUsers(): Promise<ApiResponse<User[]>> {
  try {
    const response = await fetch('/api/users');
    const data = await response.json();
    return {
      success: true,
      data: data.users,
      pagination: data.pagination
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}
```

## Custom Hooks

Type custom hooks properly:

```typescript
interface UseApiOptions {
  immediate?: boolean;
}

interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

function useApi<T>(
  fetcher: () => Promise<T>,
  options: UseApiOptions = {}
): UseApiReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    if (options.immediate) {
      refetch();
    }
  }, [options.immediate, refetch]);

  return { data, loading, error, refetch };
}
```

## Common Pitfalls

### 1. Any Type Usage

Avoid `any` - use proper types or `unknown`:

```typescript
// ❌ Bad
function processData(data: any) {
  return data.value;
}

// ✅ Good
function processData(data: unknown) {
  if (typeof data === 'object' && data !== null && 'value' in data) {
    return (data as { value: string }).value;
  }
  throw new Error('Invalid data');
}
```

### 2. Type Assertions

Use type assertions sparingly:

```typescript
// ❌ Bad
const user = getUserData() as User;

// ✅ Good
function isUser(data: unknown): data is User {
  return (
    typeof data === 'object' &&
    data !== null &&
    'id' in data &&
    'name' in data &&
    'email' in data
  );
}

const data = getUserData();
if (isUser(data)) {
  // data is now typed as User
  console.log(data.email);
}
```

## Configuration

### tsconfig.json

Use strict configuration:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "alwaysStrict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

## Conclusion

TypeScript enhances React development by providing type safety, better tooling, and improved code quality. Follow these best practices to build more maintainable and robust applications.

Remember: TypeScript is about enabling better development experiences, not about fighting the type system!
