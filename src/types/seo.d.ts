export type IJsonLdObject = Record<string, unknown>;

export interface ISEOProps {
  title: string;
  description?: string;
  name?: string;
  type?: 'website' | 'product' | 'article';
  image?: string;
  url?: string;
  canonicalPath?: string;
  noindex?: boolean;
  jsonLd?: IJsonLdObject | IJsonLdObject[];
}

export interface IBreadcrumbItem {
  name: string;
  path: string;
}

export interface IGeoCoordinates {
  latitude: number;
  longitude: number;
}
