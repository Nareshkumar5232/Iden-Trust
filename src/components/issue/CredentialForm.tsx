import { useState } from 'react';
import {
  VStack,
  FormControl,
  FormLabel,
  Input,
  Select,
  Button,
  Text,
  HStack,
  Textarea,
  Switch,
  InputGroup,
  InputRightElement,
  Tooltip,
  Box
} from '@chakra-ui/react';
import { Eye, EyeOff } from 'lucide-react';
import type { Credential, Institution } from '../../types';

interface CredentialFormProps {
  onSubmit: (data: Partial<Credential>) => void;
  initialData: Partial<Credential>;
  institutionType?: Institution['type'];
  onBack?: () => void;
}

const credentialTypes = {
  university: ['education', 'certification'],
  government: ['citizenship', 'voting_eligibility', 'license'],
  bank: ['banking', 'credit'],
  healthcare: ['medical', 'insurance'],
  corporation: ['employment', 'professional']
};

const privacyLevels = [
  { value: 'public', label: 'Public - Visible to all verifiers' },
  { value: 'selective', label: 'Selective - Choose which data to share' },
  { value: 'private', label: 'Private - Only specific verifiers' }
];

const CredentialForm = ({ onSubmit, initialData, institutionType = 'university', onBack }: CredentialFormProps) => {
  const [formData, setFormData] = useState<Partial<Credential>>({
    ...initialData,
    credential_data: initialData.credential_data || {}
  });
  const [showData, setShowData] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDataChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const parsed = JSON.parse(e.target.value);
      setFormData(prev => ({
        ...prev,
        credential_data: parsed
      }));
    } catch {
      // If not valid JSON, store as is
      setFormData(prev => ({
        ...prev,
        credential_data: e.target.value
      }));
    }
  };

  const handlePrivacyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      privacy_level: e.target.checked ? 'private' : 'public'
    }));
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      status: e.target.checked ? 'active' : 'revoked'
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const availableTypes = credentialTypes[institutionType as keyof typeof credentialTypes] || [];

  return (
    <form onSubmit={handleSubmit}>
      <VStack spacing={6} align="stretch" className="glass-card" p={6}>
        <Text fontSize="xl" fontWeight="medium">Credential Details</Text>

        <FormControl>
          <FormLabel>Credential Type</FormLabel>
          <Select
            name="credential_type"
            value={formData.credential_type}
            onChange={handleChange}
            required
          >
            <option value="">Select a type</option>
            {availableTypes.map(type => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Credential Data (JSON)</FormLabel>
          <InputGroup>
            <Textarea
              name="credential_data"
              value={
                showData 
                  ? typeof formData.credential_data === 'object'
                    ? JSON.stringify(formData.credential_data, null, 2)
                    : formData.credential_data
                  : '[Hidden]'
              }
              onChange={handleDataChange}
              minH="150px"
              fontFamily="mono"
            />
            <InputRightElement>
              <Tooltip label={showData ? 'Hide data' : 'Show data'}>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowData(!showData)}
                >
                  {showData ? <EyeOff size={16} /> : <Eye size={16} />}
                </Button>
              </Tooltip>
            </InputRightElement>
          </InputGroup>
        </FormControl>

        <HStack spacing={8}>
          <FormControl display="flex" alignItems="center">
            <FormLabel mb={0}>Make Private</FormLabel>
            <Switch
              isChecked={formData.privacy_level === 'private'}
              onChange={handlePrivacyChange}
            />
          </FormControl>

          <FormControl display="flex" alignItems="center">
            <FormLabel mb={0}>Active Status</FormLabel>
            <Switch
              isChecked={formData.status === 'active'}
              onChange={handleStatusChange}
            />
          </FormControl>
        </HStack>

        <HStack justify="flex-end" spacing={4} pt={4}>
          {onBack && (
            <Button variant="outline" onClick={onBack}>
              Back
            </Button>
          )}
          <Button type="submit" colorScheme="brand">
            Continue
          </Button>
        </HStack>
      </VStack>
    </form>
  );
};

export default CredentialForm;