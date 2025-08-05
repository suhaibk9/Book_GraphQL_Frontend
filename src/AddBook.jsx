import React, { useState } from 'react';
import { useQuery, useMutation, gql } from '@apollo/client';

const GET_AUTHORS = gql`
  query GetAuthors {
    authors {
      id
      name
    }
  }
`;

const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      publishedYear
    }
  }
`;

const ADD_BOOK = gql`
  mutation AddNewBook($title: String!, $publishedYear: Int, $authorId: ID!) {
    addNewBook(
      title: $title
      publishedYear: $publishedYear
      authorId: $authorId
    ) {
      id
      title
      publishedYear
      author {
        name
      }
    }
  }
`;

function AddBook() {
  const [title, setTitle] = useState('');
  const [publishedYear, setPublishedYear] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const {
    loading: authorsLoading,
    error: authorsError,
    data: authorsData,
  } = useQuery(GET_AUTHORS);
  const [addBook, { loading, error }] = useMutation(ADD_BOOK, {
    onCompleted: (data) => {
      setSuccessMessage(`Book "${data.addNewBook.title}" added successfully!`);
      setTitle('');
      setPublishedYear('');
      setAuthorId('');
      setTimeout(() => setSuccessMessage(''), 3000);
    },
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && authorId) {
      addBook({
        variables: {
          title,
          publishedYear: publishedYear ? parseInt(publishedYear) : null,
          authorId,
        },
      });
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Add New Book</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Book title"
          className="input-text"
        />
        <input
          type="number"
          value={publishedYear}
          onChange={(e) => setPublishedYear(e.target.value)}
          placeholder="Publication year (optional)"
          className="input-text"
        />
        {authorsLoading && <p className="loading">Loading Authors...</p>}
        {authorsError && <p className="error">Error: {authorsError.message}</p>}
        {authorsData && (
          <select
            value={authorId}
            onChange={(e) => setAuthorId(e.target.value)}
            className="input-select"
          >
            <option value="" disabled>
              Select an author
            </option>
            {authorsData.authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
        )}
        <button
          type="submit"
          className="submit-button"
          disabled={loading || !title || !authorId}
        >
          Add Book
        </button>
        {loading && <p className="loading">Adding Book...</p>}
        {error && <p className="error">Error: {error.message}</p>}
        {successMessage && <p className="success">{successMessage}</p>}
      </form>
    </div>
  );
}

export default AddBook;
