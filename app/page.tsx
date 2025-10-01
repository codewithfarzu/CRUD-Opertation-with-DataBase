// 'use client';
// import { saveData,getData, updateData, deleteData } from "./serverFunctions";
const Home = () => {
  /*   const handleClick=()=>{
      saveData();
  
    }
  
    const handleGet=async()=>{
      const res= await getData();
      console.log(res);
      
    }
  
    const handleUpdate=()=>{
      updateData();
      console.log('Data has been updated');
      
    }
  
    const handleDelete=()=>{
      deleteData();
      console.log('Data has been Deleted');
      
    } */

  return (
    <>
      {<h1 className="text-3xl">Wellcome to Data Base Home Page</h1>}

      {/*<input type="button" value="SaveData" onClick={handleClick} />
      <input type="button" value="getData" onClick={handleGet} />
      <input type="button" value="UpdateData" onClick={handleUpdate} />
      <input type="button" value="DeleteData" onClick={handleDelete} /> */}
    </>
  );
}

export default Home;