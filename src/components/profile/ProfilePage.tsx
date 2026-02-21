import React, { useState } from "react";
import "../../assets/css/profile.css"
import api from "../../service"
import { useOutletContext } from "react-router-dom";
import { useToast } from '@chakra-ui/react'

const ProfilePage = () => {

    const [user, setUser] = useOutletContext()

    const [form,setform] = useState(user)

    const toast = useToast()

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        try{
           const res = api.putData(`api/users/${window.localStorage.getItem("userid")}`,form)
           if(res.status === 401){
            console.log("error")
           }else{
            toast({
                title: 'Perfect!!!',
                position: 'top-right',
                description: "it's been changed successfully",
                status: 'success',
                duration: 2000,
                isClosable: true,
            });
            setUser(form);
           }
        }
        catch(error) {
            // Handle errors
            console.log("Error",error)
        }
    }

    return <>
        <div className="my-3 p-3 bg-body rounded shadow-sm">
            <h6 className="border-bottom pb-2 mb-0 mb-3">Personal Info</h6>
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col">
                        <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Email Address"
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                name="email"
                                value={form.email}
                                onChange={(e) => handleChange(e)} />

                            <span className="input-group-text" id="basic-addon2">@</span>
                        </div>
                    </div>
                    <div className="col">
                        <label htmlFor="exampleInputEmail1" className="form-label">Contact Number</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Contact Number"
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={form.phone}
                                name="phone"
                                onChange={(e) => handleChange(e)} />
                            <span className="input-group-text" id="basic-addon2"><i className="fa fa-mobile"></i></span>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <label htmlFor="exampleInputEmail1" className="form-label">First Name</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="First Name"
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={form.name}
                                name="name"
                                onChange={(e) => handleChange(e)} />
                            <span className="input-group-text" id="basic-addon2"><i className="fa fa-user"></i></span>
                        </div>
                    </div>
                    <div className="col">
                        <label htmlFor="exampleInputEmail1" className="form-label">Last Name</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Last Name"
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={form.lastname}
                                name="lastname"
                                onChange={(e) => handleChange(e)} />
                            <span className="input-group-text" id="basic-addon2"><i className="fa fa-user"></i></span>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <label htmlFor="exampleInputEmail1" className="form-label">Address</label>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Country"
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={form.address}
                                name="country"
                                onChange={(e) => handleChange(e)} />
                            <span className="input-group-text" id="basic-addon2"><i className="fa fa-globe" aria-hidden="true"></i></span>
                        </div>
                    </div>
                </div>

                <button type="submit" className="btn btn-default">Submit</button>
            </form>
        </div>

    </>
}


export default ProfilePage;