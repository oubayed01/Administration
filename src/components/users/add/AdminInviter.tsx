import "../../../assets/css/form.css";
import { LuCheck } from "react-icons/lu";
import { Input, Select, useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import api from "../../../service";


const BasicDetails = () => {

    const toast = useToast()

    const [lists, setLists] = useState([]);

    const [data, setData] = useState({
        role: "",
        userid: ""
    })

    const [info, setInfo] = useState({
        lastname: "",
        email: "",
    })

    const handleChange = (e) => {
        setData({
            ...data, [e.target.name]: e.target.value
        })
    }

    {/* get selected all users*/ }

    useEffect(() => {
        try {
            const data = api.getData(`api/users`);
            // Handle successful response
            if (data.status === 401) {
                toast({
                    title: 'error!!!',
                    position: 'top-right',
                    description: data.error,
                    status: 'error',
                    duration: 2000,
                    isClosable: true,
                })
            } else {
                data.then(
                    res => {
                        setLists(res["hydra:member"])
                    }
                )
            }
        }
        catch (error) {
            // Handle error
            console.error('Error fetching data:', error);
        };
    }, []); // Empty dependency array to execute once on component mount

    {/*end get selected all users*/ }

    {/* get selected user*/ }

    useEffect(() => {
        if (data.userid) {
            try {
                const resp = api.getData(`api/users/${data.userid}`);
                // Handle successful response
                if (resp.status === 401) {
                    toast({
                        title: 'error!!!',
                        position: 'top-right',
                        description: resp.error,
                        status: 'error',
                        duration: 2000,
                        isClosable: true,
                    })
                } else {
                    resp.then(
                        res => {
                            setInfo({
                                lastname: res.lastname, // Update lastname state
                                email: res.email,// Update email state
                            })
                        }
                    )
                }
            }
            catch (error) {
                // Handle error
                console.error('Error fetching data:', error);
            };
        }
    }, [data.userid]);

    {/*end get selected user*/ }


    const onSubmit = (e: any) => {
        e.preventDefault()

        let valid = true;
        let error = '';

        if (data.userid === "" || data.userid == undefined) {
            valid = false;
            error = "You need to select a user.";
        } else if (data.role === "" || data.role == undefined) {
            valid = false;
            error = "You need to select a role.";
        }

        if (!valid) {

            toast({
                title: 'Error...',
                position: 'top-right',
                description: error,
                status: 'error',
                duration: 2000,
                isClosable: true,
            });

        } else {

            try {
                api.putData("api/change-role", {
                    "new": [data.role],
                    "userid": data.userid,
                }).then(res => {
                    if (res.status == 400) {
                        toast({
                            title: 'error!!!',
                            position: 'top-right',
                            description: res.error,
                            status: 'error',
                            duration: 2000,
                            isClosable: true,
                        })
                    } else {
                        toast({
                            title: 'Perfect!!!',
                            position: 'top-right',
                            description: res.error,
                            status: 'success',
                            duration: 2000,
                            isClosable: true,
                        })
                        setData({
                            role: "",
                            userid: ""
                        })
                        setInfo({
                            email:"",
                            lastname:"",
                        })
                    }
                })

            } catch (error) {
                console.log(error)
            }

        }
    };

    return (
        <>
            <form onSubmit={onSubmit}>
                <div className='container container-admin'>
                    <div className="div-form">
                        <center><h3>Add Admin</h3></center>
                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="fonction">User </label>
                            </div>
                            <div className='col-sm-9'>
                                <Select onChange={(e) => handleChange(e)} value={data.userid} name="userid">
                                    <option value="" disabled>--- List ---</option>
                                    {lists.map((list: any) => (
                                        <option key={list.id} value={list.id}>
                                            {list.name}
                                        </option>
                                    ))}
                                </Select>
                            </div>
                        </div>

                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="fonction">Role </label>
                            </div>
                            <div className='col-sm-9'>
                                <Select onChange={(e) => handleChange(e)} value={data.role} name="role">
                                    <option value="" disabled>--- List ---</option>
                                    <option value="ADMIN WEB">ADMIN WEB</option>
                                    <option value="ADMIN SAP">ADMIN SAP</option>
                                </Select>
                            </div>
                        </div>


                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="prenom">LastName</label>
                            </div>
                            <div className='col-sm-9'>
                                <Input
                                    placeholder="LastName"
                                    value={info.lastname}
                                    readOnly
                                    className={`form-control `}
                                />
                            </div>
                        </div>

                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="prenom">Email</label>
                            </div>
                            <div className='col-sm-9'>
                                <Input
                                    placeholder="Email"
                                    value={info.email}
                                    className={`form-control`}
                                    readOnly
                                />
                            </div>
                        </div>

                        <div className="buttons">
                            <button type="submit" className='button-submit'><LuCheck style={{ color: "white", fontSize: "1.5em", marginLeft: "35%" }} /></button>
                        </div>
                    </div>
                </div >

            </form>
        </>
    );
};

export default BasicDetails;
