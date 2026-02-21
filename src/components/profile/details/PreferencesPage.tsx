import React, { useEffect, useState } from "react";
import "../../../assets/css/profile.css"
import api from "../../../service"
import { useToast } from '@chakra-ui/react'
import formatDate from '../../common/FormatDateDD'
import { useOutletContext } from "react-router-dom";

const ProfilePage = () => {

    const [user] = useOutletContext()
    const [contract,setContract] = useState({})
    
    useEffect(()=>{
        try{
            const data = api.getData(`api/contracts?employee=${user.id}`)
            if (data.status === 401) {
                console.log({ message: data.error });
            } else {
               data.then(
               res =>{
                let total = res['hydra:totalItems']
                setContract(res['hydra:member'][total-1])
               }
               )
            }
        }catch(error){
            console.log(error)
        }
    },[])

    return <>
        <div className="my-3 p-3 bg-body rounded shadow-sm">
            <h6 className="border-bottom pb-2 mb-0 mb-3">Contract Info</h6>
            <form>
                <div className="row">
                    <div className="col">
                        <label htmlFor="exampleInputEmail1" className="form-label">nb. Contract</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Email Address"
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                name="email"
                                disabled
                                value={contract.nbContract}
                                // onChange={(e) => handleChange(e)} 
                                />

                        </div>
                    </div>
                    <div className="col">
                        <label htmlFor="exampleInputEmail1" className="form-label">Contract Type</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Contact Number"
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={contract.type}
                                name="phone"
                                disabled
                                // onChange={(e) => handleChange(e)} 
                                />
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <label htmlFor="exampleInputEmail1" className="form-label">Contract Start</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="First Name"
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={formatDate(contract.start)}
                                name="name"
                                disabled
                                // onChange={(e) => handleChange(e)} 
                                />
                        </div>
                    </div>
                    <div className="col">
                        <label htmlFor="exampleInputEmail1" className="form-label">Contract End</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Last Name"
                                disabled
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={formatDate(contract.finish)}
                                name="lastname"
                                // onChange={(e) => handleChange(e)} 
                                />
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <label htmlFor="exampleInputEmail1" className="form-label">Contract Signed</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Country"
                                disabled
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={contract.signed}
                                name="country"
                                // onChange={(e) => handleChange(e)} 
                                />
                        </div>
                    </div>
                </div>
            </form>
        </div>

    </>
}


export default ProfilePage;