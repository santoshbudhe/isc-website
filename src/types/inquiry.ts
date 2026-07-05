export type InquiryContextType = 'general' | 'category' | 'brand' | 'model-number' | 'custom-requirement';

export type InquiryRequirementType =
  | 'Product Availability'
  | 'Brand Availability'
  | 'Belt Model Enquiry'
  | 'Custom Requirement'
  | 'General Enquiry';

export interface InquiryContext {
  type: InquiryContextType;
  id?: string;
  name?: string;
  imageUrl?: string;
  productCategory?: string;
  requirementType?: InquiryRequirementType;
  defaultMessage?: string;
}

export interface InquiryFormData {
  name: string;
  phoneNumber: string;
  companyName: string;
  email: string;
  requirementType: InquiryRequirementType;
  productCategory: string;
  brandOrModelNumber: string;
  quantityOrSize: string;
  requirement: string;
}

export type FieldErrorMap = Partial<Record<keyof InquiryFormData, string>>;
