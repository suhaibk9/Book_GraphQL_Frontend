import React, { useState } from 'react';
import { useMutation, gql } from '@apollo/client';

const ADD_AUTHOR = gql`
  mutation AddNewAuthor($name: String!) {
    addNewAuthor(name: $name) {
      id
      name
    }
  }
`;

function AddAuthor() {
  const [name, setName] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [addAuthor, { loading, error }] = useMutation(ADD_AUTHOR, {
    onCompleted: (data) => {
      setSuccessMessage(
        `Author "${data.addNewAuthor.name}" added successfully!`
      );
      setName('');
      setTimeout(() => setSuccessMessage(''), 3000);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name) {
      addAuthor({ variables: { name } });
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Add New Author</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Author name"
          className="input-text"
        />
        <button
          type="submit"
          className="submit-button"
          disabled={loading || !name}
        >
          Add Author
        </button>
        {loading && <p className="loading">Adding Author...</p>}
        {error && <p className="error">Error: {error.message}</p>}
        {successMessage && <p className="success">{successMessage}</p>}
      </form>
    </div>
  );
}

export default AddAuthor;
