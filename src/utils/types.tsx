export interface ISalesman {
  _id: string;
  username: string;
  password?: string;
  firstName:  string;
  lastName:   string;
  email?:     string;
  phone?:     string;
  age?:       number;
  gender?:    "male" | "female";
  address?:   string;
  createdAt: Date;
  updatedAt?: Date;
  is_deleted?: boolean;
  token?: string;
  loggedInAt?: Date;
}