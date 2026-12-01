import type {
  User,
  CreateUserDTO,
  PatchUserDTO,
  PutUserDTO,
} from "./user.type.js";
import crypton from "crypto";

const USER_DATA: User[] = [
  {
    id: "1",
    name: "Max",
    age: 30,
    comment: [{ id: 1, userId: 1, text: "Hallo Julia" }],
  },
  {
    id: "2",
    name: "Julia",
    age: 25,
    comment: [
      { id: 2, userId: 2, text: "Servus Max" },
      { id: 3, userId: 2, text: "Wie geht es dir?" },
    ],
  },
];

export function getUserById(userId: string): User {
  const user = USER_DATA.find((user) => user.id === userId.toString());
  if (!user) throw new Error(`User with ID ${userId} not found`);

  return user;
}

export function getCommentsByUserId(
  userId: string,
  skip: number = 0,
  take: number = 20,
) {
  const user = getUserById(userId.toString());
  const comments = user.comment.slice(skip, skip + take);
  return comments;
}

export function createUser(user: CreateUserDTO): User {
  if (typeof user.name !== "string" || user.name.trim() === "")
    throw new Error("Name is required");
  if (typeof user.age !== "number" || user.age <= 0)
    throw new Error("Age must be a positive number");
  const id = crypton.randomUUID();
  const newUser: User = { id, name: user.name, age: user.age, comment: [] };
  USER_DATA.push(newUser);
  return newUser;
}

export function deleteUser(userId: string): User {
  const userIndex = USER_DATA.findIndex((user) => user.id === userId);
  if (userIndex === -1) throw new Error(`User with ID ${userId} not found`);
  const deletedUser = USER_DATA.splice(userIndex, 1)[0];
  if (!deletedUser) throw new Error(`User with ID ${userId} not found`);
  return deletedUser;
}

export function updateUser(userId: string, data: PutUserDTO): User {
  if (typeof data.name !== "string" || data.name.trim() === "")
    throw new Error("Name is required");
  if (typeof data.age !== "number" || data.age <= 0)
    throw new Error("Age must be a positive number");

  const user = getUserById(userId);
  user.name = data.name;
  user.age = data.age;
  return user;
}

export function patchUser(
  userId: string,
  data: PatchUserDTO,
): User {
  const user = getUserById(userId);
  if (data.name !== undefined) {
    if (typeof data.name !== "string" || data.name.trim() === "") {
      throw new Error("Name must be a non-empty string");
    }
    user.name = data.name;
  }
  if (data.age !== undefined) {
    if (typeof data.age !== "number" || data.age <= 0) {
      throw new Error("Age must be a positive number");
    }
    user.age = data.age;
  }

  return user;
}
