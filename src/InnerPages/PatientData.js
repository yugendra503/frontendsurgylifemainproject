import React, { useEffect, useState } from 'react'
import Table from "react-bootstrap/Table"
import axios from "axios"
import InnerStyles from './InnerStyles.module.css'
const PatientData = () => {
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
  return (
    <main>
      <section className={InnerStyles.breadgum}>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
                         <h1>Patient Data</h1>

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
          <th>Name</th>
         <th>Email</th>
          <th>Phone</th>
          <th>Address</th>

          
        </tr>
      </thead>

      <tbody>
         {
          patientData.map((patient)=>{
          return(
            <tr>
              <td>{patient.name}</td>
              <td>{patient.email}</td>
              <td>{patient.phone}</td>
              <td>{patient.address}</td>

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

export default PatientData
