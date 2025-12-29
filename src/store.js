import { create } from "zustand";
import axios from "axios";

export const Store = create((set) => ({
  email: "eve.holt@reqres.in",
  password: "cityslicka",
  message: "",

  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),

  login: async () => {
    try {
      const response = await axios.post(
        "https://reqres.in/api/login",
        {
          email: Store.getState().email,
          password: Store.getState().password,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "reqres-free-v1",
          },
        }
      );

      const data = response.data;

      localStorage.setItem("token", data.token);
      set({ message: "Вход успешен! Токен сохранён." });
    } catch (error) {
      if (error.response) {
        set({ message: error.response.data.error });
      } else {
        set({ message: "Ошибка сети!" });
      }
      console.error(error);
    }
  },
}));
