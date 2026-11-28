
export interface IUser {
  fullName: string;
  email: string;
  password: string;
  address: string;
  contact: string;
  role?:
    | "super admin"
    | "customer"
    | "product manager"
    | "guest"
    | "accountant"
    | "support"
    | "inventory manager";
}