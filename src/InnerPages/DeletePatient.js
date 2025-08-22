import React, { useEffect, useState } from 'react'
import Table from "react-bootstrap/Table"
import Button from 'react-bootstrap/Button'
import axios from "axios"
import InnerStyles from './InnerStyles.module.css'
const DeletePatient = () => {
  const [patientData, setPatientData] = useState([])
  useEffect(()=>{
    axios.get(`https://backendsurgylife-1.onrender.com/patient`)
    .then((res)=>{
      setPatientData(res.data)
    })
    .catch(err=>{
      alert("unable to fetch the patient data")
    })
  })
 const deletePatientData=(pid)=>{
  axios.delete(`http://localhost:4000/patient/${pid}`)
  .then((res)=>{
    alert("Student deleted successfully")
  })
  .catch((err)=>{
    alert("unable to delete the patient data")
  })
 }


  return (
    <main>
      <section className={InnerStyles.breadgum}>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
                         <h1>Delete Patient </h1>

            </div>
          </div>

        </div>

      </section>

      <section className={`py-5 bx_shadow`}>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
 <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
         <th>Email</th>
          <th>Phone</th>
          <th>Address</th>
          <th>Action</th>
          
        </tr>
      </thead>

      <tbody>
         {
          patientData.map((patient)=>{
          return(
            <tr key={patient._id}>
              <td>{patient._id}</td>
              <td>{patient.name}</td>
              <td>{patient.email}</td>
              <td>{patient.phone}</td>
              <td>{patient.address}</td>
                <td>
                        <Button variant="danger" onClick={()=>deletePatientData(patient._id)}>Delete</Button>

                </td>
            </tr>
          )
          })
         }
          </tbody>
    </Table>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

export default DeletePatient
