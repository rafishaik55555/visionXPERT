export interface PatientData {
  currentLocationId: number;
  firstName: string;
  lastName: string;
  gender: string;
  birthDate: string;
  patientSince: string;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactNumber: string;
  emergencyContactExtension: string;
  emergencyContactAreaCode: string;
  contactAddresses: ContactAddress[];
  contactPhoneNumbers: ContactPhoneNumber[];
}

interface ContactAddress {
  contactAddressId: number;
  addressType: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  country: string;
  countrySubdivision: string;
  postalCode: string;
}

interface ContactPhoneNumber {
  contactPhoneNumberId: number;
  textMessage: boolean;
  contactId: number;
  countryCode: string;
  areaCode: string;
  prefix: string;
  number: string;
  extension: string;
  phoneType: string;
  displayOrder: number;
}

//export interface CreatePatientPayload extends PatientData {}