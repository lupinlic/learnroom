export type UserRole = 'teacher' | 'student'

export type AuthUser = {
  username: string
  displayName: string
  role: UserRole
}

export type AuthCredentials = AuthUser & {
  password: string
}

export const mockUsers: AuthCredentials[] = [
  { username: 'teacher', displayName: 'Giáo viên', role: 'teacher', password: 'teacher123' },
  { username: 'student1', displayName: 'Student 1', role: 'student', password: 'student123' },
  { username: 'student2', displayName: 'Student 2', role: 'student', password: 'student123' },
  { username: 'student3', displayName: 'Student 3', role: 'student', password: 'student123' },
]

const STORAGE_KEY = 'fe-demo-user'

export function loginUser(username: string, password: string): AuthUser {
  const found = mockUsers.find((user) => user.username === username && user.password === password)
  if (!found) {
    throw new Error('Invalid username or password')
  }
  const { password: _, ...user } = found
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  }
  return user
}

export function logoutUser() {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY)
  }
}

export function getCurrentUser(): AuthUser | null {
  if (typeof window === 'undefined') return null
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}
