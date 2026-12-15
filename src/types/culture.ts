export interface CultureDetailItem {
  id: string;
  kategori: string;
  judul: string;
  ringkasan: string;
  gambar: string;
  info1Label: string;
  info1Value: string;
  info2Label: string;
  info2Value: string;
  info3Label: string;
  info3Value: string;
  asalUsul: string;
  makna: string;
  ciriKhas: string[];
  interactivePantun?: boolean;
}

export interface RagamBudayaItem {
  id: string;
  badge: string;
  subtitle: string;
  title: string;
  description: string;
  ctaText: string;
  image: string;
}

export interface WarisanPilihanItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
}

export interface DeveloperMember {
  number: string;
  name: string;
}