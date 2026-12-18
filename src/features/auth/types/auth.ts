export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
}

export interface User {
  id: string
  name: string
  email: string
}

export interface RegisterUserRequest {
  name: string
  email: string
  password: string
}

export interface UpdateUserRequest {
  name: string
  email: string
}
