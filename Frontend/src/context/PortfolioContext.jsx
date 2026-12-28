import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/client.js';

const PortfolioContext = createContext({
  data: null,
  loading: true,
  error: '',
  refresh: () => {},
});

export const PortfolioProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPortfolio = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/public/portfolio');
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to reach portfolio API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  return (
    <PortfolioContext.Provider value={{ data, loading, error, refresh: fetchPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => useContext(PortfolioContext);
