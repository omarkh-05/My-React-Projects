import {
  createContext,
  createElement,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEYS = {
  users: "authUsers",
  currentUser: "authCurrentUser",
};

const defaultUser = {
  name: "",
  username: "",
  email: "",
  phoneNumber: "",
};
export const UserContext = createContext({
  currentUser: null,
  users: [],
  name: defaultUser.name,
  username: defaultUser.username,
  email: defaultUser.email,
  phoneNumber: defaultUser.phoneNumber,
  loginUser: () => ({ success: false, message: "No user service available." }),
  registerUser: () => ({
    success: false,
    message: "No user service available.",
  }),
  logoutUser: () => {},
});

const stripPassword = (value) => {
  if (Array.isArray(value)) {
    return value.map(stripPassword);
  }

  if (value && typeof value === "object") {
    const { password, ...rest } = value;
    return Object.fromEntries(
      Object.entries(rest).map(([key, nestedValue]) => [
        key,
        stripPassword(nestedValue),
      ]),
    );
  }

  return value;
};

const readStoredValue = (key, fallback) => {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const storedValue = window.localStorage.getItem(key);
    const parsedValue = storedValue ? JSON.parse(storedValue) : fallback;
    return stripPassword(parsedValue);
  } catch {
    return fallback;
  }
};

const writeStoredValue = (key, value) => {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(stripPassword(value)));
};

export function UserProvider({ children }) {
  const [users, setUsers] = useState(() =>
    readStoredValue(STORAGE_KEYS.users, []),
  );
  const [currentUser, setCurrentUser] = useState(() =>
    readStoredValue(STORAGE_KEYS.currentUser, null),
  );

  const registerUser = (newUser) => {
    const normalizedUser = {
      ...newUser,
      username: newUser.username?.trim(),
      email: newUser.email?.trim(),
      phoneNumber: newUser.phoneNumber?.trim(),
      id: Date.now().toString(),
    };

    const duplicateUser = users.find(
      (user) =>
        user.username?.toLowerCase() ===
          normalizedUser.username?.toLowerCase() ||
        user.email?.toLowerCase() === normalizedUser.email?.toLowerCase(),
    );

    if (duplicateUser) {
      return {
        success: false,
        message: "A user with that username or email already exists.",
      };
    }

    setUsers((prevUsers) => [...prevUsers, normalizedUser]);
    setCurrentUser(normalizedUser);

    return {
      success: true,
      user: normalizedUser,
      message: "Account created successfully.",
    };
  };

  const loginUser = (username, password) => {
    const foundUser = users.find(
      (user) => user.username?.toLowerCase() === username?.trim().toLowerCase(),
    );

    if (!foundUser || foundUser.password !== password) {
      return {
        success: false,
        message: "Username or password is incorrect.",
      };
    }

    setCurrentUser(foundUser);

    return {
      success: true,
      user: foundUser,
      message: "Signed in successfully.",
    };
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.users, users);
  }, [users]);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.currentUser, currentUser);
  }, [currentUser]);

  const value = useMemo(
    () => ({
      currentUser,
      users,
      name: currentUser?.username || "",
      username: currentUser?.username || "",
      email: currentUser?.email || "",
      phoneNumber: currentUser?.phoneNumber || "",
      loginUser,
      registerUser,
      logoutUser,
    }),
    [currentUser, users],
  );

  return createElement(UserContext.Provider, { value }, children);
}
