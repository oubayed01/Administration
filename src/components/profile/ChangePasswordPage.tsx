import React, { useState } from "react";
import "../../assets/css/profile.css"
import api from "../../service"
import PasswordStrengthBar from "./passChecker/PasswordStrength";
import { useOutletContext } from "react-router-dom";
import { useToast } from "@chakra-ui/toast";

const ProfilePage = () => {

    const toast = useToast()

    const [user, setUser] = useOutletContext()
    const [text, setText] = useState("");

    const [form, setForm] = useState({
        "new-password": "",
        "current-password": "",
        "re-password": ""
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        let validate = true;
        let msg = ""

        if (form["new-password"] == "" || form["re-password"] == "" || form["current-password"] == "") {
            validate = false;
            msg = `no empty fields`

        } else
            if (form["new-password"] != form["re-password"]) {
                validate = false;
                msg = "new and re passwords not matching!!"
            } else
                if (text == "empty" || text == "unacceptable" || text == "weak") {
                    validate = false;
                    msg = `new password is ${text}`
                }
        if (validate == false) {
            console.log(msg)
            console.log(
                toast({
                    title: 'error!!!',
                    position: 'top-right',
                    description: msg,
                    status: 'error',
                    duration: 2000,
                    isClosable: true,
                }))
        } else {
            try {
                api.putData("api/change-password", {
                    "current": form["current-password"],
                    "new": form["new-password"],
                    "userid": user.id,
                }).then(res => {
                    if (res.status == 401) {
                        toast({
                            title: 'error!!!',
                            position: 'top-right',
                            description: res.error,
                            status: 'error',
                            duration: 2000,
                            isClosable: true,
                        })
                    }else{
                        toast({
                            title: 'Perfect!!!',
                            position: 'top-right',
                            description: res.error,
                            status: 'success',
                            duration: 2000,
                            isClosable: true,
                        })
                        setForm({
                            "new-password": "",
                            "current-password": "",
                            "re-password": ""
                        })
                    }
                })

            } catch (error) {
                console.log(error)
            }
        }
    }

    return <>
        <div className="my-3 p-3 bg-body rounded shadow-sm">
            <h6 className="border-bottom pb-2 mb-0 mb-3">Change Password</h6>

            <div className="row">
                <div className="col-4">
                    <p>For Better Security,Your Password contain.</p>
                    <p> <i className="fa fa-check"></i> At least 8 characters.</p>
                    <p> <i className="fa fa-check"></i> At least 1 number.</p>
                    <p> <i className="fa fa-check"></i> At least 1 special character.</p>
                    <p> <i className="fa fa-check"></i> Mixed case characters.</p>
                </div>
                <div className="col-8">
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label">Current Password</label>
                            <div className="input-group mb-3">
                                <input
                                    name="current-password"
                                    value={form["current-password"]}
                                    onChange={(e) => handleChange(e)}
                                    type="password"
                                    className="form-control"
                                    placeholder="Current Password"
                                    aria-label="Recipient's username"
                                    aria-describedby="basic-addon2" />
                                <span className="input-group-text" id="basic-addon2"><i className="fa fa-key"></i></span>
                            </div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label">New Password</label>
                            <div className="input-group mb-3">
                                <input
                                    name="new-password"
                                    onChange={(e) => handleChange(e)}
                                    value={form["new-password"]}
                                    type="password"
                                    className="form-control"
                                    placeholder="New Password"
                                    aria-label="Recipient's username"
                                    aria-describedby="basic-addon2" />
                                <span className="input-group-text" id="basic-addon2"><i className="fa fa-key"></i></span>
                            </div>
                            <PasswordStrengthBar password={form['new-password']} setText={setText} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputEmail1" className="form-label">Confirm New Password</label>
                            <div className="input-group mb-3">
                                <input
                                    onChange={(e) => handleChange(e)}
                                    name="re-password"
                                    value={form["re-password"]}
                                    type="password"
                                    className="form-control"
                                    placeholder="Confirm New Password"
                                    aria-label="Recipient's username"
                                    aria-describedby="basic-addon2" />
                                <span className="input-group-text" id="basic-addon2"><i className="fa fa-key"></i></span>
                            </div>
                        </div>
                        <hr />
                        <button type="submit" className="btn btn-default">Submit</button>
                    </form>
                </div>
            </div>
        </div>

    </>
}


export default ProfilePage;