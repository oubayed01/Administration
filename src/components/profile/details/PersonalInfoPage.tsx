import React from "react";
import "../../../assets/css/profile.css"
import api from "../../../service"
import { useOutletContext } from "react-router-dom";
import { useToast } from '@chakra-ui/react'

const ProfilePage = () => {

    const [user, setUser] = useOutletContext()

    return <>
        <div className="my-3 p-3 bg-body rounded shadow-sm">
            <h6 className="border-bottom pb-2 mb-0 mb-3">Personal Info</h6>
            <form>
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
                                disabled
                                value={user.email}
                                // onChange={(e) => handleChange(e)} 
                                />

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
                                value={user.phone}
                                name="phone"
                                disabled
                                // onChange={(e) => handleChange(e)} 
                                />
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
                                value={user.name}
                                name="name"
                                disabled
                                // onChange={(e) => handleChange(e)} 
                                />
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
                                disabled
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={user.lastname}
                                name="lastname"
                                // onChange={(e) => handleChange(e)} 
                                />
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
                                disabled
                                aria-label="Recipient's username"
                                aria-describedby="basic-addon2"
                                value={user.address}
                                name="country"
                                // onChange={(e) => handleChange(e)} 
                                />
                            <span className="input-group-text" id="basic-addon2"><i className="fa fa-globe" aria-hidden="true"></i></span>
                        </div>
                    </div>
                </div>
            </form>
        </div>

    </>
}


export default ProfilePage;