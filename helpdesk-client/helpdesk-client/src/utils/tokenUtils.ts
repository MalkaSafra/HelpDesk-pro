export interface DecodedToken {
  id: number;
  name: string;
  email: string;
  role: string;
  iat?: number;
  exp?: number;
}

export const decodeToken = (token: string): DecodedToken | null => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload;
  } catch (error) {
    return null;
  }
};

export const isTokenExpired = (token: string | null): boolean => {
  if (!token) return true;
  
  try {
    const payload = decodeToken(token);
    
    if (!payload || !payload.exp) return false;
    
    const expirationTime = payload.exp * 1000;
    const currentTime = Date.now();
    
    return expirationTime < currentTime;
  } catch (error) {
    return true;
  }
};

export const getTokenFromStorage = (): string | null => {
  return localStorage.getItem('token');
};

export const getUserFromToken = (token: string | null): DecodedToken | null => {
  if (!token) return null;
  return decodeToken(token);
};

export const isAuthenticated = (): boolean => {
  const token = getTokenFromStorage();
  return token !== null && !isTokenExpired(token);
};

