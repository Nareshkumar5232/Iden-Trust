import React, { createContext, useContext, useState, useCallback } from 'react';
import { VerifiableCredential } from '../types/identity';
import { walletService } from '../services/walletService';

interface WalletContextValue {
  credentials: VerifiableCredential[];
  loading: boolean;
  error: string | null;
  storeCredential: (credential: VerifiableCredential) => Promise<void>;
  deleteCredential: (credentialId: string) => Promise<void>;
  searchCredentials: (query: string) => Promise<void>;
  exportCredentials: (password: string) => Promise<string>;
  importCredentials: (data: string, password: string) => Promise<void>;
  refreshCredentials: () => Promise<void>;
}

const WalletContext = createContext<WalletContextValue | undefined>(undefined);

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [credentials, setCredentials] = useState<VerifiableCredential[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshCredentials = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const creds = await walletService.getCredentials();
      setCredentials(creds);
    } catch (err) {
      setError('Failed to load credentials');
      console.error('Error loading credentials:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const storeCredential = async (credential: VerifiableCredential) => {
    try {
      setLoading(true);
      setError(null);
      await walletService.storeCredential(credential);
      await refreshCredentials();
    } catch (err) {
      setError('Failed to store credential');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteCredential = async (credentialId: string) => {
    try {
      setLoading(true);
      setError(null);
      await walletService.deleteCredential(credentialId);
      await refreshCredentials();
    } catch (err) {
      setError('Failed to delete credential');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const searchCredentials = async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      const results = await walletService.searchCredentials(query);
      setCredentials(results);
    } catch (err) {
      setError('Failed to search credentials');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const exportCredentials = async (password: string) => {
    try {
      setLoading(true);
      setError(null);
      return await walletService.exportCredentials(password);
    } catch (err) {
      setError('Failed to export credentials');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const importCredentials = async (data: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      await walletService.importCredentials(data, password);
      await refreshCredentials();
    } catch (err) {
      setError('Failed to import credentials');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Load credentials on mount
  React.useEffect(() => {
    refreshCredentials();
  }, [refreshCredentials]);

  return (
    <WalletContext.Provider
      value={{
        credentials,
        loading,
        error,
        storeCredential,
        deleteCredential,
        searchCredentials,
        exportCredentials,
        importCredentials,
        refreshCredentials,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};