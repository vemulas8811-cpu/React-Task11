import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div className="container">
      <h1>User List</h1>

      {users.map((user) => (
        <p
          key={user.id}
          className="user-item"
          onClick={() => navigate(`/user/${user.id}`)}
        >
          {user.name}
        </p>
      ))}
    </div>
  );
}

export default UserList;