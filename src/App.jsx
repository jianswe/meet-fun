import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { auth } from "./firebase";
import Auth from "./components/Auth";
import GroupList from "./components/GroupList";
import GroupPage from "./components/GroupPage";
import CreateGroup from "./components/CreateGroup";
import UserProfileDropdown from "./components/UserProfileDropdown";
import CreateEvent from './pages/CreateEvent';
import Chat from './pages/Chat';
import SelectTopic from './pages/SelectTopic';

// Fake user (replace with Firebase Auth if needed)
const mockUser = { uid: '123', displayName: 'TestUser' };

export default function App() {
  const [user, setUser] = useState(auth.currentUser);
  const [topic, setTopic] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(setUser);
    return unsubscribe;
  }, []);

  return (
    <Router>
      <nav>
        <Link to="/">Groups</Link> | 
        <Link to="/create-group">Create Group</Link> | 
         {user ? (
            <UserProfileDropdown />
        ) : (
          <Link to="/auth">Sign In</Link>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<SelectTopic setTopic={setTopic} />} />
        <Route path="/chat" element={<Chat topic={topic} user={mockUser} />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/group/:groupId" element={<GroupPage />} />
        <Route path="/group/:groupId/create-event" element={<CreateEvent />} />
        <Route path="/create-group" element={<CreateGroup />} />
        
      </Routes>
    </Router>
  );
}



// import React, { useState } from 'react';

// export default function App() {
//   const [screen, setScreen] = useState('welcome');
//   const [selectedInterests, setSelectedInterests] = useState([]);
//   const [chatMessages, setChatMessages] = useState([
//     { from: 'Alex', text: 'Want to hike this weekend?' },
//     { from: 'You', text: 'Yes, count me in!' },
//     { from: 'Alex', poll: ['Sat', 'Sun', 'Mon'] },
//   ]);

//   const toggleInterest = (interest) => {
//     setSelectedInterests((prev) =>
//       prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
//     );
//   };

//   if (screen === 'welcome') {
//     return (
//       <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 20 }}>
//         <h1>Find your people. Make it happen.</h1>
//         <button style={btn} onClick={() => setScreen('interests')}>Sign in with Google</button>
//         <button style={btn} onClick={() => setScreen('interests')}>Sign in with Apple</button>
//         <button style={btn} onClick={() => setScreen('interests')}>Sign in with Email</button>
//       </div>
//     );
//   }

//   if (screen === 'interests') {
//     const interests = ['Hiking', 'Board Games', 'Live Music', 'Fitness', 'Volunteering', 'Photography'];
//     return (
//       <div style={{ padding: 20 }}>
//         <h2>Select your interests</h2>
//         <div style={{ display: 'flex', flexWrap: 'wrap' }}>
//           {interests.map((interest) => (
//             <button
//               key={interest}
//               style={{
//                 padding: 10,
//                 margin: 5,
//                 backgroundColor: selectedInterests.includes(interest) ? '#4ade80' : '#e5e7eb',
//                 borderRadius: 20,
//                 border: 'none',
//                 cursor: 'pointer'
//               }}
//               onClick={() => toggleInterest(interest)}
//             >
//               {interest}
//             </button>
//           ))}
//         </div>
//         <button style={{ ...btn, marginTop: 20 }} onClick={() => setScreen('chat')}>Continue</button>
//       </div>
//     );
//   }

//   if (screen === 'chat') {
//     return (
//       <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', padding: 10 }}>
//         <h2>Group Chat</h2>
//         <div style={{ flex: 1, overflowY: 'auto' }}>
//           {chatMessages.map((msg, idx) => (
//             <div key={idx} style={{ marginBottom: 10 }}>
//               <strong>{msg.from}</strong>
//               {msg.text && <p>{msg.text}</p>}
//               {msg.poll && (
//                 <div style={{ display: 'flex', flexWrap: 'wrap' }}>
//                   {msg.poll.map((opt) => (
//                     <button key={opt} style={btnSmall}>{opt}</button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//         <div style={{ display: 'flex', marginTop: 'auto' }}>
//           <input placeholder="Type a message" style={{ flex: 1, border: '1px solid #ccc', borderRadius: 20, padding: '5px 10px' }} />
//           <button style={{ ...btnSmall, marginLeft: 5 }}>Send</button>
//         </div>
//       </div>
//     );
//   }
// }

// const btn = {
//   padding: 15,
//   backgroundColor: '#e5e7eb',
//   borderRadius: 10,
//   textAlign: 'center',
//   margin: '5px 0',
//   cursor: 'pointer',
//   border: 'none'
// };

// const btnSmall = {
//   padding: 10,
//   backgroundColor: '#e5e7eb',
//   borderRadius: 10,
//   textAlign: 'center',
//   margin: 5,
//   border: 'none',
//   cursor: 'pointer'
// };
