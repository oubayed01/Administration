import React, { useState } from "react";
import "../../../assets/css/profile.css"
import api from "../../../service"
import { useToast } from '@chakra-ui/react'

const ProfilePage = (props: any) => {

    const user = props.user;
    const [form, setForm] = useState({
        email: user.email,
        name: user.name,
        lastname: user.lastname,
        address: user.address,
        phone: user.phone,
    })
    const toast = useToast()

    const setBlogPosts = props.setBlogPosts
    const setOpenEdit = props.setOpenEdit
    const openEdit = props.openEdit

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        try {
            const res = api.putData(`api/users/${user.id}`, form)
            if (res.status === 401) {
                console.log("error")
            } else {
                setOpenEdit(!openEdit)
                toast({
                    title: 'Perfect!!!',
                    position: 'top-right',
                    description: "it's been changed successfully",
                    status: 'success',
                    duration: 2000,
                    isClosable: true,
                });
                const data = api.getData(`api/users`);

                            data.then(
                                res => {
                                    setBlogPosts(res["hydra:member"])
                                }
                            )
            }
        }
        catch (error) {
            // Handle errors
            console.log("Error", error)
        }
    }

    return <>
        <div className="popup">
            <div className="popup-inner">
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
                                    name="address"
                                    onChange={(e) => handleChange(e)} />
                                <span className="input-group-text" id="basic-addon2"><i className="fa fa-globe" aria-hidden="true"></i></span>
                            </div>
                        </div>
                    </div>
                    <div className='buttons-edit'>
                        <button type="button" onClick={() => setOpenEdit(!openEdit)}>No</button>
                        <button type="submit">Yes</button>
                    </div>
                </form>
            </div>
        </div>
    </>
}


export default ProfilePage;