import React, { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import type { Identity } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  identity: Identity | null;
  wallet: ethers.Wallet | null;
  connect: (password: string) => Promise<void>;
  disconnect: () => void;
  generateBackupPhrase: () => string;
  updateIdentity: (updates: Partial<Identity>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const WALLET_STORAGE_KEY = 'encrypted_wallet';
const IDENTITY_STORAGE_KEY = 'encrypted_identity';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [wallet, setWallet] = useState<ethers.Wallet | null>(null);

  // Encrypt data with user's password
  const encryptData = async (data: any, password: string): Promise<string> => {
    const wallet = ethers.Wallet.createRandom();
    const encryptedData = await wallet.encrypt(password, {
      data: JSON.stringify(data)
    });
    return encryptedData;
  };

  // Decrypt data with user's password
  const decryptData = async (encryptedData: string, password: string): Promise<any> => {
    try {
      const wallet = await ethers.Wallet.fromEncryptedJson(encryptedData, password);
      const decryptedData = JSON.parse(wallet.privateKey);
      return decryptedData;
    } catch (error) {
      throw new Error('Failed to decrypt data: Invalid password');
    }
  };

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      const storedWallet = localStorage.getItem(WALLET_STORAGE_KEY);
      const storedIdentity = localStorage.getItem(IDENTITY_STORAGE_KEY);
      
      if (storedWallet && storedIdentity) {
        try {
          // Ask for password through UI in a production app
          const password = sessionStorage.getItem('temp_password');
          if (!password) {
            return;
          }

          const decryptedWallet = await ethers.Wallet.fromEncryptedJson(storedWallet, password);
          const decryptedIdentity = await decryptData(storedIdentity, password);

          setWallet(decryptedWallet);
          setIdentity(decryptedIdentity);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Failed to restore session:', error);
          // Clear potentially corrupted data
          localStorage.removeItem(WALLET_STORAGE_KEY);
          localStorage.removeItem(IDENTITY_STORAGE_KEY);
        }
      }
    };
    
    checkAuth();
  }, []);

  const connect = async (password: string) => {
    try {
      // Create new wallet
      const wallet = ethers.Wallet.createRandom();
      if (!wallet.mnemonic) {
        throw new Error('Failed to generate wallet with mnemonic');
      }

      // Create new identity
      const newIdentity: Identity = {
        id: wallet.address,
        full_name: '',
        date_of_birth: '',
        nationality: '',
        identity_hash: ethers.keccak256(ethers.toUtf8Bytes(wallet.address)),
        wallet_address: wallet.address,
        backup_phrase: wallet.mnemonic.phrase,
        verification_level: 'unverified',
        is_active: true,
      };

      // Encrypt and store wallet
      const encryptedWallet = await wallet.encrypt(password);
      localStorage.setItem(WALLET_STORAGE_KEY, encryptedWallet);

      // Encrypt and store identity
      const encryptedIdentity = await encryptData(newIdentity, password);
      localStorage.setItem(IDENTITY_STORAGE_KEY, encryptedIdentity);

      // Store password temporarily in session storage
      sessionStorage.setItem('temp_password', password);

      setWallet(wallet);
      setIdentity(newIdentity);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      throw new Error('Failed to create secure wallet');
    }
  };

  const disconnect = () => {
    try {
      localStorage.removeItem(WALLET_STORAGE_KEY);
      localStorage.removeItem(IDENTITY_STORAGE_KEY);
      sessionStorage.removeItem('temp_password');
      setWallet(null);
      setIdentity(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Error during disconnect:', error);
    }
  };

  const generateBackupPhrase = () => {
    if (!wallet?.mnemonic?.phrase) {
      throw new Error('No wallet connected or mnemonic not available');
    }
    return wallet.mnemonic.phrase;
  };

  const updateIdentity = async (updates: Partial<Identity>) => {
    if (!identity || !isAuthenticated) {
      throw new Error('Not authenticated');
    }

    try {
      const password = sessionStorage.getItem('temp_password');
      if (!password) {
        throw new Error('Session expired');
      }

      const updatedIdentity = { ...identity, ...updates };
      const encryptedIdentity = await encryptData(updatedIdentity, password);
      localStorage.setItem(IDENTITY_STORAGE_KEY, encryptedIdentity);
      setIdentity(updatedIdentity);
    } catch (error) {
      console.error('Failed to update identity:', error);
      throw new Error('Failed to update identity');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        identity,
        wallet,
        connect,
        disconnect,
        generateBackupPhrase,
        updateIdentity
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};