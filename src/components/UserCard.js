import React from 'react';

const UserCard = ({ user }) => {
    return (
        <div className="user-card">
            <h4>{user.name || user.username || 'User'}</h4>
            <p><strong>User ID:</strong> {user.user_id || user.id}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone || 'N/A'}</p>
            <p><strong>Status:</strong> {user.status || 'Active'}</p>
            <p><strong>Joined:</strong> {user.created_at || user.createdAt || 'Unknown'}</p>
        </div>
    );
};

export default UserCard;
