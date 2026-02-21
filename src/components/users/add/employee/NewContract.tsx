import "../../../../assets/css/form.css";
import { LuArrowBigLeft } from "react-icons/lu";
import { LuArrowBigRight } from "react-icons/lu";
import { Input, Select, useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import  getYesterday from "../../../common/Yesterday"

const BasicDetails = (props: any) => {
    const yesterdayDate = getYesterday();

    const toast = useToast()

    const [contract, setContract] = useState({
        type: "",
        start: "",
        finish: "",
        approved: false,
        check: props.check
    });

    const handleChange = (e: any) => {
        setContract({
            ...contract, [e.target.name]: e.target.value
        })
    }


    const onSubmit = (e: any) => {
        e.preventDefault()

        let valid = true;
        let error = '';

        if (contract.type === "" || contract.type == undefined) {
            valid = false;
            error = "You need to write a type.";
        } else if (contract.start == undefined) {
            valid = false;
            error = "You need to select a date.";
        } else if (new Date(contract.start) > new Date(contract.finish)) {
            valid = false;
            error = "date start need to be higher or equal to date finish";
        }else if (new Date(contract.start) < new Date(yesterdayDate)) {
            valid = false;
            error = "date start need to be higher or equal to today's date";
        }

        if (contract.finish == '') {
            setContract({
                ...contract, "finish": null
            })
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

            props.actions({ "contract": contract })

        }
    };

    useEffect(() => {
        let initVal = props.prevdata.contract;

        setContract({
            type: initVal ? initVal.type : "",
            start: initVal ? initVal.start : "",
            finish: initVal ? initVal.finish : "",
            approved: false,
            check: props.check
        })

    }, [])

    return (
        <>
            <form onSubmit={onSubmit}>
                <div className='container container-admin'>
                    <div className="div-form">
                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="prenom">Type</label>
                            </div>
                            <div className='col-sm-9'>
                                <Select onChange={(e) => handleChange(e)} value={contract.type} name="type">
                                    <option value="" disabled>--- List ---</option>
                                    <option value="CDD">CDD</option>
                                    <option value="CDI">CDI</option>
                                </Select>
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
                                    value={contract.start}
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
                                    value={contract.finish}
                                    className={`form-control`}
                                    onChange={(e) => handleChange(e)}
                                />
                            </div>
                        </div>

                        <div className='buttons-stepper'>
                            <button className='button-back' onClick={props.prevs}><LuArrowBigLeft style={{ color: "white", fontSize: "1.5em", alignContent: "center" }} /></button>
                            <button type="submit" className='button-next'><LuArrowBigRight style={{ color: "white", fontSize: "1.5em", alignContent: "center" }} /></button>
                        </div>

                    </div>
                </div>

            </form>
        </>
    );
};

export default BasicDetails;
