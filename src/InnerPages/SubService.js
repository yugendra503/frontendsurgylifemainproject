import React, { useEffect, useState } from 'react'
import innerStyles from "./InnerStyles.module.css"
import axios from 'axios'
import { NavLink, useParams } from "react-router-dom"
const SubService = () => {
  const [data, setData] = useState([])
  const [data1, setData1] = useState([])

  const { sid,snamedata } = useParams();
  useEffect(() => {
      axios.get(`http://localhost:4000/service/${sid}`)
      .then((res) => {
        setData(res.data)
      })
      .catch((err) => {
        alert("Error Fetching services")
      })

           axios.get(`http://localhost:4000/subservicename/${snamedata}`)
      .then((res) => {
        setData1(res.data)
      })
      .catch((err) => {
        alert("Error Fetching sub services")
      })

      
      
  },[sid,snamedata] )
  return (
    <main>

      <section className={innerStyles.breadgum}>
        <div className='container'>
          <div className='row'>

            <div className='col-md-12'>
              <h1>{data.sname}</h1>
            </div>
          </div>
        </div>
      </section>


      <section className={`py-5 ${innerStyles.aboutus}`}>
        <div className='container'>
          <div className='row'>

            <p>{data.sdesc}</p>
            <div className='my-4'>
            <div className='row'>
              {
                data1.map((item) => {
                  return(
                   <div className='col-md-3' key={item._id}>
                    <div className={`${innerStyles.sbx_shadow} mb-4`}>
                      <h5>
                        <NavLink to=''>
                          {item.subsname}
                        </NavLink>
                      </h5>
                    </div>
                   </div>
                  )
                })
              }
            </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}

export default SubService