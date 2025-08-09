import { useState, useEffect, useCallback } from 'react';
import { searchArticles } from '../services/nytApi';

/**
 * Custom hook untuk mengelola pencarian artikel
 */
const useArticleSearch = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);

  // Fungsi untuk melakukan pencarian
  const fetchArticles = useCallback(async (query, pageNum) => {
    if (!query) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await searchArticles(query, pageNum);
      
      // Ekstrak data yang diperlukan dari respons API
      const { docs, metadata } = data.response;
      
      setArticles(docs || []);
      setTotalResults(metadata?.hits || 0);
      
      // Hitung total halaman (NYT API membatasi hingga 100 halaman)
      const calculatedTotalPages = Math.ceil((metadata?.hits || 0) / 10);
      setTotalPages(calculatedTotalPages);
      
    } catch (err) {
      setError(err);
      setArticles([]);
      setTotalResults(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }, []);

  // Efek untuk memuat artikel saat query atau halaman berubah
  useEffect(() => {
    if (searchQuery) {
      fetchArticles(searchQuery, page);
    }
  }, [searchQuery, page, fetchArticles]);

  // Fungsi untuk memulai pencarian baru
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    setPage(0); // Reset ke halaman pertama saat pencarian baru
  }, []);

  // Fungsi untuk mengubah halaman
  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
    // Scroll ke atas halaman
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    articles,
    loading,
    error,
    searchQuery,
    page,
    totalPages,
    totalResults,
    handleSearch,
    handlePageChange,
  };
};

export default useArticleSearch;