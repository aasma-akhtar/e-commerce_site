import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="usersPage">
      <h1>👥 Users Data</h1>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="usersContainer">
          {users.map((user) => (
            <div key={user.id} className="userCard">
              <h3>{user.name}</h3>
              <p>👤 {user.username}</p>
              <p>📧 {user.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Users;