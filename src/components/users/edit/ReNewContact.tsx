import "../../../assets/css/form.css";
import { LuCheck } from "react-icons/lu";

import { Input, Select, useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../service";
import getYesterday from "../../common/Yesterday"
import formatDate from "../../common/FormatDateYYYY"


const BasicDetails = () => {
    const yesterdayDate = getYesterday();

    const toast = useToast()
    const navigate = useNavigate()

    const [data, setData] = useState();
    const { id } = useParams();

    const handleChange = (e: any) => {
        setData({
            ...data, [e.target.name]: e.target.value
        })
    }

    useEffect(() => {
        try {
            const data = api.getData(`api/contracts/${id}`);
            // Handle successful response
            if (data.status === 401) {
                console.log({ message: data.error });
            } else {
                data.then(
                    res => {
                        setData(res)
                        console.log(res)
                    }
                )
            }
        } catch (error) {
            // Handle errors
            console.error('Error:', error);
        }
    }, [])

    const onSubmit = (e: any) => {
        e.preventDefault()

        let valid = true;
        let error = '';

        if (data.type === "" || data.type == undefined) {
            valid = false;
            error = "You need to write a type.";
        } else if (data.start == undefined) {
            valid = false;
            error = "You need to select a date.";
        }else if (new Date(data.start) < new Date(yesterdayDate)) {
            valid = false;
            error = "date start need to be higher or equal to today's date ";
        } 
        else if (new Date(data.start) > new Date(data.finish)) {
            valid = false;
            error = "date start need to be higher or equal to date finish";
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

            let dataToPush={}

           if(data.finish === ""){
             dataToPush = {
                contractid:id,
                userid: data?.employee.id,
                type: data.type,
                start: data.start,
                finish:  null,
            }
           }else{
            dataToPush = {
                contractid:`${id}`,
                userid: data?.employee.id,
                type: data.type,
                start: data.start,
                finish: data.finish,
            }
           }

            try {
                api.postData(`api/renew`, dataToPush).then(res => {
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
                        navigate("/contract")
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
                        <center><h3>Add Contract</h3></center>
                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="fonction">User </label>
                            </div>
                            <div className='col-sm-9'>
                            <Input
                                    type="text"
                                    name="name"
                                    placeholder="LastName"
                                    value={data?.employee.name}
                                    className={`form-control `}
                                    readOnly
                                    onChange={(e) => handleChange(e)}
                                />
                            </div>
                        </div>
                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="prenom">Type</label>
                            </div>
                            <div className='col-sm-9'>
                            <Input
                                    type="text"
                                    name="type"
                                    placeholder="LastName"
                                    value={data?.type}
                                    className={`form-control `}
                                    readOnly
                                    onChange={(e) => handleChange(e)}
                                />
                            </div>
                        </div>

                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="prenom">Date Start</label>
                            </div>
                            <div className='col-sm-9'>
                                <Input
                                    type="date"
                                    name="start"
                                    placeholder="LastName"
                                    min={new Date().toISOString().split('T')[0]}
                                    value={formatDate(data?.start)}
                                    className={`form-control `}
                                    onChange={(e) => handleChange(e)}
                                />
                            </div>
                        </div>

                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="prenom">Date Finish</label>
                            </div>
                            <div className='col-sm-9'>
                                <Input
                                    type="date"
                                    name="finish"
                                    placeholder="Email"
                                    min={new Date().toISOString().split('T')[0]}
                                    value={formatDate(data?.finish)}
                                    className={`form-control`}
                                    onChange={(e) => handleChange(e)}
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
