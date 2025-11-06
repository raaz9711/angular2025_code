// Models representing the JSONPlaceholder user object
// See: https://jsonplaceholder.typicode.com/users/1

// Geographic coordinates for an address
export interface Geo {
  // Latitude as string (API returns string values)
  lat: string;
  // Longitude as string
  lng: string;
}

// Postal address shape
export interface Address {
  // Street name
  street: string;
  // Suite or apartment number
  suite: string;
  // City name
  city: string;
  // Zip code
  zipcode: string;
  // Geo coordinates nested object
  geo: Geo;
}

// Company information shape
export interface Company {
  // Company name
  name: string;
  // Company's catch phrase
  catchPhrase: string;
  // Business slogan / bs field
  bs: string;
}

// Full User model matching the provided JSON
export interface User {
  // Unique user id
  id: number;
  // Full name
  name: string;
  // Username/handle
  username: string;
  // Email address
  email: string;
  // Nested address object
  address: Address;
  // Phone number string (may include extensions)
  phone: string;
  // Website URL or host
  website: string;
  // Company information
  company: Company;
}