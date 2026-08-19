import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { getUserById } from "../api/user.api";

function UserView() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchUserData(id) {
    try {
      setLoading(true);
      const userData = await getUserById(id);
      setUser(userData);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Fetch user data based on userId if needed
    if (userId) {
      fetchUserData(userId);
    }
  }, [userId]);
  return (
    <div>
      <h1>User View</h1>
      {loading ? <div>Loading user data...</div> : null}
      {error ? <div>Error: {error.message}</div> : null}
      {user && (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Username: {user.username}</p>
          <p>Phone:{user.phone}</p>
          <p>Website:{user.website}</p>
        </div>
      )}
    </div>
  );
}

export default UserView;
