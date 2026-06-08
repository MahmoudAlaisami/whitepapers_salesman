export interface ISalesman {
  _id?: string;
  username: string;
  password?: string;
  firstName:  string;
  lastName:   string;
  email?:     string;
  phone?:     string;
  age?:       number;
  birthDate: Date;
  gender?:    "male" | "female" | "";
  address?:   string;
  createdAt?: Date;
  updatedAt?: Date;
  is_deleted?: boolean;
  token?: string;
  loggedInAt?: Date;
}

/** Matches Creditor API document (no username / birthDate / gender on model) */
export interface ICreditor {
  _id?: string;
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  businessName?: string;
  address?: string;
  status?: "active" | "suspended";
  salesman_id?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  is_deleted?: boolean;
}