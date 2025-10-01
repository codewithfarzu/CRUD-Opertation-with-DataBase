'use server';
import sql from "./db";

export const setdata = async ({ name, age, email }: { name: string, age: number, email: string }) => {
    await sql`insert into users values(${name},${age},${email})`;
    console.log('data has been saved');
}

export const getData = async () => {
    const Data = await sql`select * from users`;
    return Data;
}

export const updateData = async (sno: number,userData:{name: string, age: number, email: string}) => {
   await sql`update users set name=${userData.name}, age=${userData.age}, email=${userData.email} where sno=${sno}`;
}

export const deleteData = async (sno: number) => {
    const res = await sql`delete from users where sno=${sno}`;
    return res;
}

export const getSingleData = async (n: number) => {
    const Data = await sql`select * from users where sno=${n}`;
    return Data;
}