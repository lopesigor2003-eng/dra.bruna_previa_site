export interface Testimonial {
  id: string;
  name: string;
  photoUrl: string;
  rating: number;
  text: string;
  tag?: string;
}

export interface SpecialtyItem {
  id: string;
  title: string;
  category: 'ortodontia' | 'odontopediatria';
  shortDescription: string;
  fullDescription: string;
  features: string[];
  idealFor: string;
  iconName: string;
}

export interface ClinicInfo {
  name: string;
  doctorName: string;
  fullName: string;
  cro: string;
  rating: number;
  reviewsCount: number;
  phoneDisplay: string;
  phoneWhatsapp: string;
  whatsappUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  address: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    fullAddress: string;
  };
  workingHours: {
    days: string;
    hours: string;
  };
  googleMapsUrl: string;
  googleMapsEmbedSrc: string;
  paymentMethods: string[];
  mission: string;
  values: string[];
}
