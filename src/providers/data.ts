import { BaseRecord, DataProvider, GetListParams, GetListResponse } from "@refinedev/core";
import { Subject } from "../types";

const mockSubjects: Subject[] = [
  {
    id: "1",
    name: "Introduction to Computer Science",
    code: "CS101",
    department: "Computer Science",
    description: "Fundamentals of programming, algorithms, and computational thinking for beginners.",
    createdAt: "2026-01-15T09:00:00Z",
  },
  {
    id: "2",
    name: "Calculus II",
    code: "MATH201",
    department: "Mathematics",
    description: "Advanced calculus covering integrals, differential equations, and series.",
    createdAt: "2026-01-15T09:00:00Z",
  },
  {
    id: "3",
    name: "Physics for Engineers",
    code: "PHYS150",
    department: "Physics",
    description: "Applied physics concepts including mechanics, thermodynamics, and electromagnetism.",
    createdAt: "2026-01-15T09:00:00Z",
  },
];

export const dataProvider : DataProvider = {
  getList: async<TData extends BaseRecord = BaseRecord>({ resource }:
    GetListParams): Promise<GetListResponse<TData>> => {
      if(resource !== "subjects") return{data: [] as TData[], total: 0};
        return {
          data: mockSubjects as TData[],
          total: mockSubjects.length, 
        }
      },

      getOne: async() => {throw new Error("This function is not present in mock.")},
      create: async() => {throw new Error("This function is not present in mock.")},
      update: async() => {throw new Error("This function is not present in mock.")},
      deleteOne: async() => {throw new Error("This function is not present in mock.")},
      
      getApiUrl: () => "",
  }

// import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";
// import { API_URL } from "./constants";
// export const { dataProvider, kyInstance } = createSimpleRestDataProvider({
//   apiURL: API_URL,
// });
