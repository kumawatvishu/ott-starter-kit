import React from "react";
import { useUsers } from "../AppProvider/hooks";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { myAxios } from "../../utils/axios";

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = React.useState(null);
  const navigate = useNavigate();
  const users = useUsers();

  const login = React.useCallback((user) => {
    if (user) {
      setAuthUser(user);
      navigate("/browser");
    }
  }, []);


  

  const logout = React.useCallback(() => {
    setAuthUser(null);
  }, []);

  const contextValue = React.useMemo(
    () => ({
      authUser,
      login,
      logout,
    }),
    [authUser, login, logout]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
