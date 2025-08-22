import React, { useState } from 'react'
import Styles from '../InnerPages/InnerStyles.module.css'
import axios from 'axios'

const AddPatient = () => {
  const [name,setName]=useState("")
  const[email,setEmail]=useState("")
  const[phone,setPhone]=useState("")
  const[address,setAddress]=useState("")
  
  const AddPatientdata=(e)=>{
    e.preventDefault()
    axios.post(`https://backendsurgylife-1.onrender.com/patient`,{name,email,phone,address})
    .then(res=>{
      alert("Patient Added Successfully");
      setName("");
      setEmail("");
      setPhone("");
      setAddress("");
    })
    .catch(err=>{
      console.error("Error Adding the patient:",err)
    })
  }
  return (
    <main>
      <section className={Styles.breadgum}>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-12'>
            <h1>Add Patient</h1>
            </div>
          </div>
        </div>
      </section>
            
            <section className='py-5'>
              <div className='container'>
                <div className='row'>
                  <div className='col-md-4 mx-auto'>
                    <div className={Styles.bx_shadow}>
                    <form onSubmit={AddPatientdata}>

                      <div className='mb-3'>
                          <input type='text' 
                          name='name'
                          placeholder='Name' 
                          className='form-control '
                          value={name}
                          onChange={(e)=>setName(e.target.value)}
                          />
                         
                      </div>

                        <div className='mb-3'>
                          <input type='text' 
                          name='email'
                          placeholder='Email' 
                          className='form-control '
                          value={email}
                          onChange={
                            (e)=>setEmail(e.target.value)
                          }
                          />
                      </div>
                             <div className='mb-3'>
                          <input type='text' 
                          name='phone'
                          placeholder='Phone' 
                          className='form-control '
                          value={phone}
                          onChange={
                            (e)=>setPhone(e.target.value)
                          }
                          />
                      </div>
                             <div className='mb-3'>
                          <input type='text' 
                          name='address'
                          placeholder='Address' 
                          className='form-control '
                          value={address}
                             onChange={
                              (e)=>setAddress(e.target.value)
                             }                          />
                      </div>

                      
                             <div className='mb-3'>
                          <input type='submit'  
                          className='btn btn-success '/>
                      </div>

                    </form>
                    </div>
                  </div>
                </div>
              </div>
            </section>

    </main>
  )
}

export default AddPatient
