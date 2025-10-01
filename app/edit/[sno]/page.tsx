'use client';
import React, { useState, useEffect } from "react";
import { getSingleData, updateData } from "@/app/serverFunctions";
import Link from "next/link";
import type { User } from "@/app/_component/type";

const Edit = ({ params }: { params: Promise<{ sno: number }> }) => {
    const { sno } = React.use(params);


    const [data, setData] = useState<User>({ name: "", age: 0, email: "" });
    const [message, setMessage] = useState("");


    useEffect(() => {
        const getData = async () => {
            const res = await getSingleData(sno);
            if (res.length > 0) {
                setData(res[0] as User);
            }
        }
        getData();
    }, []);



    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setData({ ...data, [e.target.name]: e.target.value });
    }

    const handleUpdate = async () => {
        await updateData(sno, data);

        setMessage("Data has been Updated");
    }

    return (
        <>
            <div className="mt-10 text-2xl input-box">
                <label>Name :</label>
                <input type="text" className="outline-2 pl-3 rounded-sm" name='name' required value={data.name} onChange={handleChange} /><br />

                <label>Age :</label>
                <input type="text" className="outline-2 pl-3 rounded-sm" name='age' required value={data.age} onChange={handleChange} /><br />


                <label>Email :</label>
                <input type="text" className="outline-2 pl-3 rounded-sm" name='email' required value={data.email} onChange={handleChange} /><br />

                {<input type="button" value="Update" className="mr-2" onClick={handleUpdate} />}
                &nbsp;&nbsp;&nbsp;
                <Link href="/show">Show</Link>
                {
                    message && (
                        <div className="bg-green-100 text-green-800 text-sm font-medium px-4 py-2 rounded text-center border-green-300 animate-pulse">
                            {message}
                        </div>
                    )
                }
            </div>
        </>
    );
}

export default Edit;