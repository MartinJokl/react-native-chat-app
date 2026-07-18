import { FullContact } from "@/types/contact";
import { createContext } from "react";


export const ContactContext =  createContext<FullContact | undefined>(undefined);
export const ContactIdContext = createContext<number | undefined>(undefined);