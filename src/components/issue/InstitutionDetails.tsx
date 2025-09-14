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
  useToast,
  FormHelperText,
  InputGroup,
  InputLeftElement
} from '@chakra-ui/react';
import { Building2, Mail, Globe } from 'lucide-react';
import type { Institution } from '../../types';

interface InstitutionDetailsProps {
  onSubmit: (data: Institution) => void;
  initialData: Institution;
}

const institutionTypes = [
  'university',
  'government',
  'bank',
  'healthcare',
  'corporation'
] as const;

const InstitutionDetails = ({ onSubmit, initialData }: InstitutionDetailsProps) => {
  const [formData, setFormData] = useState<Institution>(initialData);
  const toast = useToast();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Validate required fields
      if (!formData.name || !formData.type) {
        throw new Error("Please fill in all required fields");
      }

      // Basic URL validation
      if (formData.website && !isValidUrl(formData.website)) {
        throw new Error("Please enter a valid website URL");
      }

      // Submit data
      onSubmit({
        ...formData,
        verification_level: formData.verification_level || 'unverified',
        is_active: true,
        joined_date: formData.joined_date || new Date().toISOString()
      });
    } catch (error) {
      toast({
        title: "Validation Error",
        description: error instanceof Error ? error.message : "Please check your inputs",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <VStack spacing={6} align="stretch" className="glass-card" p={6}>
        <Text fontSize="xl" fontWeight="medium">Institution Details</Text>

        {/* Institution Name */}
        <FormControl isRequired>
          <FormLabel>Institution Name</FormLabel>
          <InputGroup>
            <InputLeftElement>
              <Building2 size={20} />
            </InputLeftElement>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter institution name"
            />
          </InputGroup>
        </FormControl>

        {/* Institution Type */}
        <FormControl isRequired>
          <FormLabel>Institution Type</FormLabel>
          <Select
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="">Select a type</option>
            {institutionTypes.map(type => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </Select>
          <FormHelperText>
            This determines what types of credentials you can issue
          </FormHelperText>
        </FormControl>

        {/* Institution Email */}
        <FormControl>
          <FormLabel>Contact Email</FormLabel>
          <InputGroup>
            <InputLeftElement>
              <Mail size={20} />
            </InputLeftElement>
            <Input
              name="email"
              type="email"
              value={formData.email || ''}
              onChange={handleChange}
              placeholder="Enter contact email"
            />
          </InputGroup>
        </FormControl>

        {/* Institution Website */}
        <FormControl>
          <FormLabel>Website</FormLabel>
          <InputGroup>
            <InputLeftElement>
              <Globe size={20} />
            </InputLeftElement>
            <Input
              name="website"
              type="url"
              value={formData.website || ''}
              onChange={handleChange}
              placeholder="Enter website URL"
            />
          </InputGroup>
        </FormControl>

        {/* Institution Address */}
        <FormControl>
          <FormLabel>Physical Address</FormLabel>
          <Input
            name="address"
            value={formData.address || ''}
            onChange={handleChange}
            placeholder="Enter physical address"
          />
        </FormControl>

        <Button type="submit" colorScheme="brand" size="lg" mt={4}>
          Continue
        </Button>
      </VStack>
    </form>
  );
};

export default InstitutionDetails;