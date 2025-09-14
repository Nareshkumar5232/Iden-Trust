import { VerifiableCredential } from '../types/identity';
import { cryptoService } from './cryptoService';

class WalletService {
  private readonly STORAGE_KEY = 'encrypted_credentials';
  private readonly METADATA_KEY = 'credential_metadata';

  async storeCredential(credential: VerifiableCredential): Promise<void> {
    try {
      // In production: Encrypt credential before storing
      const encryptedCredential = await this.encryptCredential(credential);
      const credentials = await this.getStoredCredentials();
      
      credentials.push(encryptedCredential);
      await this.saveCredentials(credentials);

      // Store searchable metadata separately
      await this.updateMetadata(credential);
    } catch (error) {
      console.error('Failed to store credential:', error);
      throw new Error('Failed to store credential');
    }
  }

  async getCredentials(): Promise<VerifiableCredential[]> {
    try {
      const encrypted = await this.getStoredCredentials();
      return Promise.all(encrypted.map(cred => this.decryptCredential(cred)));
    } catch (error) {
      console.error('Failed to get credentials:', error);
      return [];
    }
  }

  async deleteCredential(credentialId: string): Promise<void> {
    try {
      const credentials = await this.getStoredCredentials();
      const filtered = credentials.filter(cred => 
        this.decryptCredential(cred).then(dc => dc.id !== credentialId)
      );
      await this.saveCredentials(filtered);
      await this.removeMetadata(credentialId);
    } catch (error) {
      console.error('Failed to delete credential:', error);
      throw new Error('Failed to delete credential');
    }
  }

  async searchCredentials(query: string): Promise<VerifiableCredential[]> {
    try {
      const metadata = await this.getMetadata();
      const matchingIds = Object.keys(metadata).filter(id => 
        metadata[id].some(term => term.toLowerCase().includes(query.toLowerCase()))
      );
      
      const credentials = await this.getCredentials();
      return credentials.filter(cred => matchingIds.includes(cred.id));
    } catch (error) {
      console.error('Failed to search credentials:', error);
      return [];
    }
  }

  async exportCredentials(password: string): Promise<string> {
    try {
      const credentials = await this.getCredentials();
      const key = await cryptoService.deriveKey(password);
      return await cryptoService.encryptData(credentials, key);
    } catch (error) {
      console.error('Failed to export credentials:', error);
      throw new Error('Failed to export credentials');
    }
  }

  async importCredentials(encryptedData: string, password: string): Promise<void> {
    try {
      const key = await cryptoService.deriveKey(password);
      const credentials: VerifiableCredential[] = await cryptoService.decryptData(encryptedData, key);
      for (const cred of credentials) {
        await this.storeCredential(cred);
      }
    } catch (error) {
      console.error('Failed to import credentials:', error);
      throw new Error('Failed to import credentials');
    }
  }

  private async encryptCredential(credential: VerifiableCredential): Promise<string> {
    try {
      return await cryptoService.encryptData(credential, this.getEncryptionKey());
    } catch (error) {
      console.error('Failed to encrypt credential:', error);
      throw new Error('Failed to encrypt credential');
    }
  }

  private async decryptCredential(encrypted: string): Promise<VerifiableCredential> {
    try {
      return await cryptoService.decryptData(encrypted, this.getEncryptionKey());
    } catch (error) {
      console.error('Failed to decrypt credential:', error);
      throw new Error('Failed to decrypt credential');
    }
  }

  private getEncryptionKey(): string {
    // In production: Use proper key management
    return 'wallet_encryption_key';
  }

  private async getStoredCredentials(): Promise<string[]> {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  private async saveCredentials(credentials: string[]): Promise<void> {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(credentials));
  }

  private async updateMetadata(credential: VerifiableCredential): Promise<void> {
    const metadata = await this.getMetadata();
    metadata[credential.id] = this.extractSearchableTerms(credential);
    localStorage.setItem(this.METADATA_KEY, JSON.stringify(metadata));
  }

  private async removeMetadata(credentialId: string): Promise<void> {
    const metadata = await this.getMetadata();
    delete metadata[credentialId];
    localStorage.setItem(this.METADATA_KEY, JSON.stringify(metadata));
  }

  private async getMetadata(): Promise<Record<string, string[]>> {
    const stored = localStorage.getItem(this.METADATA_KEY);
    return stored ? JSON.parse(stored) : {};
  }

  private extractSearchableTerms(credential: VerifiableCredential): string[] {
    return [
      credential.type.join(' '),
      credential.issuer,
      ...Object.values(credential.credentialSubject)
        .filter(value => typeof value === 'string')
        .map(value => value as string)
    ];
  }
}

export const walletService = new WalletService();