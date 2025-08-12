import React, { useState } from 'react';

const backend_url = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';

function EventForm() {
  const [formData, setFormData] = useState({
    user_id: '',
    title: '',
    description: '',
    start_datetime: '',
    end_datetime: '',
    location: ''
  });

  const [message, setMessage] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();

    const { user_id, title, start_datetime, end_datetime } = formData;
    if (!user_id || !title || !start_datetime || !end_datetime) {
      setMessage('user_id, title, start_datetime and end_datetime are required');
      return;
    }

    try {
      const response = await fetch(`${backend_url}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        setMessage(`Event created with id ${data.id}`);
        setFormData({
          user_id: '',
          title: '',
          description: '',
          start_datetime: '',
          end_datetime: '',
          location: ''
        });
      } else {
        const errorData = await response.json();
        setMessage(`Error: ${errorData.error}`);
      }
    } catch (error) {
      setMessage('Error: ' + error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>User ID:</label>
        <input
          type="number"
          name="user_id"
          value={formData.user_id}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label>Title:</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label>Description:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Start Date and Time:</label>
        <input
          type="datetime-local"
          name="start_datetime"
          value={formData.start_datetime}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label>End Date and Time:</label>
        <input
          type="datetime-local"
          name="end_datetime"
          value={formData.end_datetime}
          onChange={handleChange}
          required
        />
      </div>
      <div>
        <label>Location:</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Create Event</button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default EventForm;