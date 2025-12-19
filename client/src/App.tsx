import { gql } from "@apollo/client"
import { useMutation, useQuery } from "@apollo/client/react";
import React, { useState } from "react";

const GET_AUTHORS_WITH_BOOKS = gql`
  query GetAuthors {
    authors {
      id
      name
      books {
        id
        title
      }
    }
  }
`;

const ADD_AUTHOR = gql`
  mutation AddAuthor($name: String!) {
    addAuthor(name: $name) {
      id
      name
    }
  }
`;

const ADD_BOOK = gql`
  mutation AddBook($title: String!, $authorId: Int!) {
    addBook(title: $title, authorId: $authorId) {
      id
      title
    }
  }
`;


interface Book {
  id: string;
  title: string;
}

interface Author {
  id: string;
  name: string;
  books: Book[];
}


const App = () => {
  const [authorName, setAuthorName] = useState("");

  const [bookTitle, setBookTitle] = useState("");
  const [selectedAuthorId, setSelectedAuthorId] = useState("");

  const [addAuthorFunction, { loading: authorLoading }] = useMutation(ADD_AUTHOR, {
    refetchQueries: [{ query: GET_AUTHORS_WITH_BOOKS }]
  });

  const [addBookFunction, { loading: bookLoading }] = useMutation(ADD_BOOK, {
    refetchQueries: [{ query: GET_AUTHORS_WITH_BOOKS }]
  });

  const handleAuthorSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!authorName.trim()) return;

    addAuthorFunction({ variables: { name: authorName } });

    setAuthorName("");
  }

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!bookTitle.trim() || !selectedAuthorId) {
      alert("Lütfen kitap adı ve yazar seçiniz!");
      return;
    }

    addBookFunction({
      variables: {
        title: bookTitle,
        authorId: parseInt(selectedAuthorId)
      }
    });

    setBookTitle("");
    setSelectedAuthorId("");
  }

  const { loading, error, data } = useQuery<{ authors: Author[] }>(GET_AUTHORS_WITH_BOOKS);

  if (loading) return <h1>Loading...</h1>
  if (error) return <h1>{error.message}</h1>

  return (
    <div className="p-5 font-mono max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">📕 Kütüphane Yönetim Paneli</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">

        {/* SOL TARAF: YAZAR EKLEME */}
        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
          <h3 className="font-bold mb-4 text-blue-800 text-lg">👤 Yeni Yazar Ekle</h3>
          <form onSubmit={handleAuthorSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Yazar Adı (Örn: Orhan Pamuk)"
              className="border p-3 rounded focus:outline-blue-500"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
            />
            <button
              type="submit"
              disabled={authorLoading}
              className="bg-blue-600 text-white p-3 rounded hover:bg-blue-700 font-bold disabled:opacity-50"
            >
              {authorLoading ? "Ekleniyor..." : "Yazarı Kaydet"}
            </button>
          </form>
        </div>

        {/* SAĞ TARAF: KİTAP EKLEME */}
        <div className="bg-green-50 p-6 rounded-xl border border-green-200">
          <h3 className="font-bold mb-4 text-green-800 text-lg">📖 Yazara Kitap Ekle</h3>
          <form onSubmit={handleBookSubmit} className="flex flex-col gap-3">

            {/* 1. Kitap Adı Input */}
            <input
              type="text"
              placeholder="Kitap Adı (Örn: Kara Kitap)"
              className="border p-3 rounded focus:outline-green-500"
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
            />

            {/* 2. Yazar Seçimi (SELECT BOX) */}
            <select
              className="border p-3 rounded focus:outline-green-500 bg-white"
              value={selectedAuthorId}
              onChange={(e) => setSelectedAuthorId(e.target.value)}
            >
              <option value="">-- Bir Yazar Seçin --</option>
              {/* Mevcut yazarları buraya dolduruyoruz */}
              {data?.authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              disabled={bookLoading}
              className="bg-green-600 text-white p-3 rounded hover:bg-green-700 font-bold disabled:opacity-50"
            >
              {bookLoading ? "Ekleniyor..." : "Kitabı Kaydet"}
            </button>
          </form>
        </div>

      </div>

      {/* LİSTELEME ALANI */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data?.authors.map((author) => (
          <div key={author.id} className="border border-gray-200 bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-2 border-b pb-2 mb-3">
              <span className="text-2xl">✍️</span>
              <h2 className="text-xl font-bold text-gray-800">{author.name}</h2>
            </div>

            <ul className="space-y-2">
              {author.books.length > 0 ? (
                author.books.map((book) => (
                  <li key={book.id} className="flex items-center gap-2 text-gray-700 bg-gray-50 p-2 rounded">
                    <span className="text-xs">📘</span> {book.title}
                  </li>
                ))
              ) : (
                <li className="text-gray-400 italic text-sm">Bu yazarın kitabı yok.</li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App
