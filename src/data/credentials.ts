export interface Credential {
  name: string;
  issuingOrganization: string;
  issueDate: string;
  credentialUrl?: string;
  credentialImage?: string;
}

const credentials: Credential[] = [];

export default credentials;
