import prisma from "../config/prisma";

export const getAllTodos = () => {
  return prisma.todo.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getTodoById = (id: number) => {
  return prisma.todo.findUnique({
    where: { id },
  });
};

export const createTodoService = (data: any) => {
  return prisma.todo.create({
    data: {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
    },
  });
};
export const updateTodoService = (id: number, data: any) => {
  return prisma.todo.update({
    where: { id },
    data: {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
    },
  });
};
export const deleteTodoService = (id: number) => {
  return prisma.todo.delete({
    where: { id },
  });
};