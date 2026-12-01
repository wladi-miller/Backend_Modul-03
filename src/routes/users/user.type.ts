export type User = {
  id: string;
  name: string;
  age: number;
  comment: Comment[];
};

export type Comment = {
  id: number;
  userId: number;
  text: string;
};

export type CreateUserDTO = Omit<User, "id" | "comment">;
export type PatchUserDTO = Partial<Pick<User, "name" | "age">>;
export type PutUserDTO = Pick<User, "name" | "age">;
