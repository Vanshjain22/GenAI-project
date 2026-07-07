import { useContext} from "react";
import { AuthContext } from "../auth.context.jsx";
import {login, register, logout, getUser} from "../services/auth.api";

export function useAuth() {
  const context = useContext(AuthContext);

   if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  const { user, setUser, loading, setLoading } = context;

  const handleLogin = async ({ email, password }) => {
    try {
      setLoading(true);
      const data = await login({ email, password });
      setUser(data.user);
      return data;
    } catch (err) {
      console.log(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({ username, email, password }) => {
    try {
      setLoading(true);
      const data = await register({ username, email, password });
      setUser(data.user);
      return data;
    } catch (err) {
      console.log(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLoading(true);
      await logout();
      setUser(null);
    } catch (err) {
      console.log(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const handleGetUser = async () => {
    try {
      setLoading(true);
      const data = await getUser();
      setUser(data.user);
      return data.user;
    } catch (err) {
      console.log(err);
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };


  return {
    user,
    setUser,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
    handleGetUser,
  };
}