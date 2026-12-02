import React from 'react'
 import friends from '../data/friends';
function FriendList() {
  return (
    <div>
        <h1>My Friends</h1>
        <p>Total Friends: {friends.length}</p>
        {friends.map((friend) => (
            <div key={friend.id}>
                <div>
                    <h3>{friend.name} - {friend.age} - {friend.address} <button>{friend.isFollowing ? 'Unfollow' : 'Follow'}</button></h3> 
                    
                </div>
                
            </div>
        ))}

    </div>
  )
}

export default FriendList