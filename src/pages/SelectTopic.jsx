import React from 'react';
import { useNavigate } from 'react-router-dom';

const topics = ['Hiking', 'Photography', 'Cooking', 'Tech'];

export default function SelectTopic({ setTopic }) {
  const navigate = useNavigate();

  function chooseTopic(t) {
    setTopic(t);
    navigate('/chat');
  }

  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">Select a Topic</h1>
      <div className="flex flex-wrap gap-2">
        {topics.map(t => (
          <button key={t} onClick={() => chooseTopic(t)} className="btn btn-outline">
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
