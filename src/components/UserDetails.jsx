import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function UserDetails() {
  const { id } = useParams(); 
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h1>{user.name}</h1>

      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>

      <p><strong>Company:</strong> {user.company.name}</p>

      <h3>Address</h3>
      <p>{user.address.street}</p>
      <p>{user.address.city}</p>
      <p>{user.address.zipcode}</p>
    </div>
  );
}

export default UserDetails;