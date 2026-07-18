import { FullContact } from "@/types/contact";
import { createContext } from "react";


export default createContext<FullContact | undefined>(undefined);