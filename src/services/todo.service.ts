import { prisma }  from "../lib/prisma";
import { esClient } from '../config/elasticsearch';
// model name Todo becomes lowercase todo in the Prisma Client
//after  run npx prisma generate, Prisma reads your schema
export const createTodo = async(title: string)=>{
     const todo = await  prisma.todo.create({
        data:{title}
    })

      await esClient.index({
    index: 'todos',
    id: todo.id,
    document: { title }
  });

  return todo;
}

export const getTodo=async()=>{
    return prisma.todo.findMany()
}

export const updateTodo=async(id: string, completed:boolean)=>{
    return prisma.todo.update({
        where:{id},
        data:{completed}
    })
}
export const deleteTodo=async(id:string)=>{
    return prisma.todo.delete({
        where:{id}
    })
}


export const searchTodos = async (query: string) => {
  const result = await esClient.search({
    index: 'todos',
    query: {
      match: { title: query }
    }
  });

  return result.hits.hits;
};