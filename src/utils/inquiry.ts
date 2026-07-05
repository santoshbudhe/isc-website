import { FieldErrorMap, InquiryContext, InquiryFormData, InquiryRequirementType } from '../types/inquiry';

export function createInquiryContext(context: InquiryContext): InquiryContext {
  return {
    type: context.type,
    id: context.id,
    name: context.name,
    imageUrl: context.imageUrl,
    productCategory: context.productCategory ?? (context.type === 'category' ? context.name : undefined),
    requirementType: context.requirementType ?? getDefaultRequirementType(context.type),
    defaultMessage: context.defaultMessage ?? getDefaultInquiryMessage(context),
  };
}

export function getDefaultRequirementType(type: InquiryContext['type']): InquiryRequirementType {
  if (type === 'category') return 'Product Availability';
  if (type === 'brand') return 'Brand Availability';
  if (type === 'model-number') return 'Belt Model Enquiry';
  if (type === 'custom-requirement') return 'Custom Requirement';
  return 'General Enquiry';
}

export function getDefaultInquiryMessage(context: InquiryContext): string {
  if (context.type === 'category' && context.name) {
    return `I would like to enquire about ${context.name}.\nPlease let me know available brands, sizes, pricing and delivery time.`;
  }
  if (context.type === 'brand' && context.name) {
    return `I would like to enquire about ${context.name}. Please help me check suitable products or model options.`;
  }
  if (context.type === 'model-number') {
    return 'I would like to check availability using a model number. Please help me identify the correct product or alternative.';
  }
  if (context.type === 'custom-requirement') {
    return 'I have a custom industrial belt, pulley or component requirement. I can share a sample, photograph or drawing through WhatsApp.';
  }
  return 'I would like to enquire about an industrial belt or power transmission component.';
}

export function buildInquiryWhatsAppMessage(form: InquiryFormData, context: InquiryContext): string {
  const lines = [
    'Hello Mukramin,',
    '',
    `Requirement type: ${form.requirementType}`,
    context.name ? `Enquiry about: ${context.name}` : '',
    `Name: ${form.name.trim()}`,
    form.companyName.trim() ? `Company: ${form.companyName.trim()}` : '',
    `Phone: ${form.phoneNumber.trim()}`,
    `Email: ${form.email.trim()}`,
    form.brandOrModelNumber.trim() ? `Brand or model: ${form.brandOrModelNumber.trim()}` : '',
    form.productCategory.trim() ? `Product category: ${form.productCategory.trim()}` : '',
    form.quantityOrSize.trim() ? `Quantity / Size: ${form.quantityOrSize.trim()}` : '',
    '',
    'Requirement:',
    form.requirement.trim(),
  ];
  return lines.filter((line) => line !== '').join('\n');
}

export function validateInquiryForm(form: InquiryFormData): FieldErrorMap {
  const errors: FieldErrorMap = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  const digits = form.phoneNumber.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) errors.phoneNumber = 'Please enter a valid phone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!form.requirementType) errors.requirementType = 'Please select the requirement type.';
  if (form.requirement.trim().length < 10) errors.requirement = 'Please provide a little more detail.';
  return errors;
}
