export interface DID {
  id: string;
  controller: string;
  created: Date;
  updated: Date;
  publicKey: PublicKey[];
  authentication: string[];
  assertionMethod: string[];
  verificationMethod: string[];
}

export interface PublicKey {
  id: string;
  type: string;
  controller: string;
  publicKeyHex: string;
}

export interface IdentityState {
  did: DID | null;
  isAuthenticated: boolean;
  verifiableCredentials: VerifiableCredential[];
  presentationRequests: PresentationRequest[];
}

export interface VerifiableCredential {
  id: string;
  type: string[];
  issuer: string;
  issuanceDate: Date;
  expirationDate?: Date;
  credentialSubject: {
    id: string;
    [key: string]: any;
  };
  proof: {
    type: string;
    created: Date;
    verificationMethod: string;
    proofPurpose: string;
    proofValue: string;
  };
}

export interface PresentationRequest {
  id: string;
  type: string[];
  verifier: string;
  created: Date;
  expires: Date;
  requestedAttributes: {
    name: string;
    restrictions?: {
      [key: string]: any;
    };
  }[];
}

export interface ZKProof {
  type: string;
  proof: string;
  attributes: {
    [key: string]: string;
  };
  revealedAttributes: string[];
}

export interface IdentityBackup {
  did: DID;
  encryptedSeed: string;
  recoveryKey: string;
  timestamp: Date;
}

export interface RecoveryOptions {
  type: 'phrase' | 'key' | 'social';
  data: string;
  threshold?: number;
  guardians?: string[];
}