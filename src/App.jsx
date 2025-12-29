import { Store } from "./store";

export default function App() {
  const {
    message,
    setEmail,
    setPassword,
    login,
  } = Store();
  const handleSubmit = (e) => {
    e.preventDefault();
    login();
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
        </div>
        <div>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Пароль"
          />
        </div>
        <button type="submit">Войти</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
