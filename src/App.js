import React, { useState, useEffect } from 'react';
import UserCard from './components/UserCard';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(resp => resp.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching users:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mt-5">
      {loading ? (
        <div className="spinner-container">
          <div className="spinner">
            <div className="double-bounce1"></div>
            <div className="double-bounce2"></div>
          </div>
        </div>
      ) : (
        <div className="row">
          {users.map(user => (
            <div key={user.id} className="col-12 col-sm-6 col-md-4 mb-4">
  <UserCard user={user} />
</div>

          ))}
        </div>
      )}
    </div>
  );
}

export default App;
