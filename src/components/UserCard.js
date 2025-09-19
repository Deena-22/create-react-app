import React from 'react';

function UserCard({ user }) {
  const { name, username, email, phone, website, address, company } = user;
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${username}.svg?options[mood][]=happy`;

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={avatarUrl}
        className="card-img-top p-3"
        alt={`${username}'s avatar`}
      />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="card-text"><strong>Username:</strong> {username}</p>
        <p className="card-text"><strong>Email:</strong> {email}</p>
        <p className="card-text"><strong>Phone:</strong> {phone}</p>
        <p className="card-text">
          <strong>Website:</strong>{' '}
          <a href={`http://${website}`} target="_blank" rel="noreferrer">
            {website}
          </a>
        </p>
        <p className="card-text">
          <strong>Address:</strong> {address.street}, {address.city}
        </p>
        <p className="card-text"><strong>Company:</strong> {company.name}</p>
      </div>
    </div>
  );
}

export default UserCard;
