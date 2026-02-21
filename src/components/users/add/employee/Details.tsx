import { useState } from "react";
import "../../../../assets/css/form.css";
import { LuArrowBigLeft, LuCheck } from "react-icons/lu";
import { useNavigate } from 'react-router-dom';
import { Box, Input, useToast } from "@chakra-ui/react";
import api from "../../../../service";

const Details = (props: any) => {


    const navigate = useNavigate()
    const data = props.prevdata
    const toast = useToast()
    const user = data.data
    const contract = data.contract

    function formatDate(dateString: any) {

        if (!dateString || dateString === undefined) {
            return "infinity"
        } else {

            const date = new Date(dateString);
            const day = String(date.getDate()).padStart(2, '0');
            const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is zero-based
            const year = date.getFullYear();

            return `${day}/${month}/${year}`;
        }
    }

    const onSubmit = (e: any) => {
        e.preventDefault()

            let dataToPush = {
                "name": user.name,
                "lastname": user.lastname,
                "email": user.email,
                "post": user.post,
                "picture": user.picture,
                "address": user.address,
                "phone": user.phone,
                "password": user.password,
                "type": contract.type,
                "start": contract.start,
                "finish": contract.finish,
            }

            try {
                api.postData("api/add-user", dataToPush).then(res => {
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
                        navigate("/employees")
                    }
                })

            } catch (error) {
                console.log(error)
            }
    }

    return (
        <form onSubmit={onSubmit}>
            {/* 

                            <Box className="col-xl-6 col-sm-6 mb-xl-1 mb-2">
                                <Box className="card-body p-2">
                                    <Box className="col-14">
                                        
                                        <Box>
                                            <label className='col-form-label' htmlFor="nom">Type:&nbsp;</label>
                                            {contract.type}
                                        </Box>
                                        <Box>
                                            <label className='col-form-label' htmlFor="prenom">Start:&nbsp;</label>
                                            {formatDate(contract.start)}
                                        </Box>
                                        <Box>
                                            <label className='col-form-label' htmlFor="fonction">Finish:&nbsp;</label>
                                            {formatDate(contract.finish)}
                                        </Box>

                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box > */}
            <div className='container container-admin'>
                <div className="div-form">
                    <div className="row">
                        <div className="col">
                            <label htmlFor="prenom">Contract Type</label>
                            <Input
                            readOnly
                                type="text"
                                name="type"
                                value={contract.type}
                            />
                        </div>

                        <div className="col">
                            <label htmlFor="prenom">Contract Start</label>
                            <Input
                            readOnly
                                type="text"
                                name="type"
                                value={formatDate(contract.start)}
                            />
                        </div>
                        <div className="col">
                            <label htmlFor="prenom">Contract Finish</label>
                            <Input
                            readOnly
                                type="text"
                                name="type"
                                value={formatDate(contract.finish)}
                            />
                        </div>
                    </div>

                    <div className="row">
                        <div className="col">
                            <label htmlFor="prenom">Name</label>
                            <Input
                            readOnly
                                placeholder="Name"
                                name="name"
                                value={user.name}
                                className={`form-control `}
                            />
                        </div>
                        <div className="col">
                            <label htmlFor="prenom">Post</label>
                            <Input
                            readOnly
                                name="post"
                                placeholder="Post"
                                value={user.post}
                                className={`form-control`}
                            />

                        </div>

                        <div className="col">
                            <label htmlFor="prenom">LastName</label>
                            <Input
                            readOnly
                                name="lastname"
                                placeholder="LastName"
                                value={user.lastname}
                                className={`form-control `}
                            />
                        </div>
                    </div>

                    <div className="row">

                        <div className="col">
                            <label htmlFor="prenom">Address</label>
                            <Input
                            readOnly
                                type="text"
                                name="Address"
                                placeholder="Address"
                                value={user.address}
                                className={`form-control`}
                            />
                        </div>
                        <div className="col">
                            <label htmlFor="prenom">Phone</label>
                            <Input
                            readOnly
                                type="text"
                                name="Phone"
                                placeholder="Phone"
                                value={user.phone}
                                className={`form-control`}

                            />
                        </div>
                        <div className="col">
                            <label htmlFor="prenom">Picture:</label>
                            <Input
                            readOnly
                                type="text"
                                value={user.picture} />
                        </div>




                    </div>
                    <div className="row">
                        <div className="col">
                            <label htmlFor="prenom">Password</label>
                            <Input
                            readOnly
                                name="password"
                                placeholder="Password"
                                value={user.password}
                            />
                        </div>
                        <div className="col">
                            <label htmlFor="prenom">Email</label>
                            <Input
                            readOnly
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={user.email}
                                className={`form-control`}
                            />
                        </div>
                    </div>

                    <div className='buttons-stepper'>
                        <button className='button-back' onClick={props.prevs}><LuArrowBigLeft style={{ color: "white", fontSize: "1.5em", alignContent: "center" }} /></button>
                        <button type='submit' className='submit' ><LuCheck style={{ color: "white", fontSize: "1.5em", alignContent: "center" }} /></button>
                    </div>

                </div>
            </div>
        </form>
    );
};

export default Details;

