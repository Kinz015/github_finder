import { useState } from "react";
import Search from "../components/Search";
import type { UserProps } from "../types/user";
import User from "../components/User";
import Erro from "../components/Erro";

export default function Home() {
  const [user, setUser] = useState<UserProps | null>(null);
  const [error, setError] = useState(false);

  const loadUser = async (userName: string) => {
    setError(false);
    setUser(null);
    const res = await fetch(`https://api.github.com/users/${userName}`);

    const data = await res.json();

    if (res.status === 404) {
      setError(true);
      setUser(null);
      return;
    }

    const { avatar_url, login, location, followers, following } = data;

    setUser({ avatar_url, login, location, followers, following });
  };

  return (
    <div>
      <Search loadUser={loadUser} />
      {user && <User {...user} />}
      {error && <Erro />}
    </div>
  );
}
