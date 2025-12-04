// User.jsx
import React, { Fragment } from "react";
import "./User.css";

function User() {
  const users = [
    { id: "u1", name: "Padma", age: 25 },
    { id: "u2", name: "Hema", age: 30 },
    { id: "u3", name: "Marvel", age: 28 },
    { id: "u4", name: "Sophia", age: 22 },
  ];

  return (
    <div className="user-card">
      <h2>User Table (Using React.Fragment)</h2>

      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <Fragment key={user.id}>
              <tr>
                <td>{user.name}</td>
                <td>{user.age}</td>
              </tr>
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default User;
