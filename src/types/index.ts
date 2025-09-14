export interface Identity {
  id: string;
  full_name: string;
  date_of_birth: string;
  nationality: string;
  identity_hash: string;
  wallet_address: string;
  backup_phrase: string;
  verification_level: 'unverified' | 'basic' | 'enhanced' | 'premium';
  is_active: boolean;
}

export interface Credential {
  id: string;
  credential_type: 'citizenship' | 'education' | 'employment' | 'healthcare' | 'banking' | 'voting_eligibility';
  issuer_name: string;
  issuer_type: string;
  credential_data: Record<string, any>;
  verification_hash: string;
  issue_date: string;
  expiry_date?: string;
  qr_code: string;
  verification_count: number;
  status: 'active' | 'revoked' | 'expired';
  privacy_level: 'public' | 'selective' | 'private';
}

export interface Verification {
  id: string;
  credential_id: string;
  verifier_name: string;
  verification_type: 'KYC' | 'age' | 'qualification' | 'health' | 'voting';
  verification_result: boolean;
  verification_method: 'QR' | 'online' | 'manual';
  location?: string;
  is_offline: boolean;
  verification_metadata: Record<string, any>;
  timestamp: string;
}

export interface Institution {
  id: string;
  name: string;
  type: 'university' | 'government' | 'bank' | 'healthcare' | 'corporation';
  address?: string;
  email?: string;
  website?: string;
  verification_level: 'unverified' | 'pending' | 'verified';
  is_active: boolean;
  joined_date: string;
}

export interface VerificationResult {
  success: boolean;
  message: string;
  credential: Credential;
  timestamp: string;
}