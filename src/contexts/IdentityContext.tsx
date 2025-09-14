import React, { createContext, useContext, useState, useEffect } from 'react';
import type { IdentityState, RecoveryOptions } from '../types/identity';
import { identityService } from '../services/identityService';

interface IdentityContextValue extends IdentityState {
  createIdentity: (method?: string) => Promise<void>;
  backupIdentity: (password: string) => Promise<void>;
  recoverIdentity: (options: RecoveryOptions) => Promise<void>;
  disconnect: () => Promise<void>;
}

const IdentityContext = createContext<IdentityContextValue | undefined>(undefined);

export const IdentityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<IdentityState>({
    did: null,
    isAuthenticated: false,
    verifiableCredentials: [],
    presentationRequests: []
  });

  useEffect(() => {
    // Check for existing identity on mount
    const initializeIdentity = async () => {
      const did = await identityService.getDID();
      if (did) {
        setState(prev => ({
          ...prev,
          did,
          isAuthenticated: true
        }));
      }
    };

    initializeIdentity();
  }, []);

  const createIdentity = async (method?: string) => {
    try {
      const did = await identityService.createDID(method);
      setState(prev => ({
        ...prev,
        did,
        isAuthenticated: true
      }));
    } catch (error) {
      console.error('Failed to create identity:', error);
      throw error;
    }
  };

  const backupIdentity = async (password: string) => {
    try {
      await identityService.backupIdentity(password);
    } catch (error) {
      console.error('Failed to backup identity:', error);
      throw error;
    }
  };

  const recoverIdentity = async (options: RecoveryOptions) => {
    try {
      const did = await identityService.recoverIdentity(options);
      setState(prev => ({
        ...prev,
        did,
        isAuthenticated: true
      }));
    } catch (error) {
      console.error('Failed to recover identity:', error);
      throw error;
    }
  };

  const disconnect = async () => {
    setState({
      did: null,
      isAuthenticated: false,
      verifiableCredentials: [],
      presentationRequests: []
    });
  };

  return (
    <IdentityContext.Provider
      value={{
        ...state,
        createIdentity,
        backupIdentity,
        recoverIdentity,
        disconnect
      }}
    >
      {children}
    </IdentityContext.Provider>
  );
};

export const useIdentity = () => {
  const context = useContext(IdentityContext);
  if (context === undefined) {
    throw new Error('useIdentity must be used within an IdentityProvider');
  }
  return context;
};