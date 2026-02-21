import "../../../assets/css/form.css";
import { LuCheck } from "react-icons/lu";
import { Input, Select, useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import api from "../../../service";
import getYesterday from "../../common/Yesterday"


const BasicDetails = () => {

    const toast = useToast()
    const yesterdayDate = getYesterday();

    const [lists, setLists] = useState([]);

    const [data, setData] = useState({
        userid: "",
        type: "",
        start: "",
        finish: "",
    });

    const formatDate = (inputDate) => {
        const date = new Date(inputDate);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    };

    const handleChange = (e: any) => {
        const { name, value } = e.target;

        // Convert date format if needed
        const formattedValue = name.includes('date') ? formatDate(value) : value;

        setData({
            ...data,
            [name]: formattedValue,
        });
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
        } else if (new Date(data.start) < new Date(yesterdayDate)) {
            valid = false;
            error = "date start need to be higher or equal to today's date";
        } else if (new Date(data.start) > new Date(data.finish)) {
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


            let dataToPush = {}

            if (data.finish == "") {
                dataToPush = {
                    userid: `${data.userid}`,
                    type: data.type,
                    start: new Date(data.start),
                    finish: new Date(data.start),
                    sold: 1
                }
            } else {
                let sold = (new Date(data.finish).getDate() - new Date(data.start).getDate()) + 1;
                dataToPush = {
                    userid: `${data.userid}`,
                    type: data.type,
                    start: new Date(data.start),
                    finish: new Date(data.finish),
                    sold: sold
                }
            }



            try {
                api.postData("api/add-absence", dataToPush).then(res => {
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
                            userid: "",
                            type: "",
                            start: "",
                            finish: "",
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
                        <center><h3>Add Absence</h3></center>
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
                                <label htmlFor="prenom">Type</label>
                            </div>
                            <div className='col-sm-9'>
                                <Input
                                    placeholder="Type"
                                    name="type"
                                    value={data.type}
                                    className={`form-control `}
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
                                    value={data.start}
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
                                    min={new Date().toISOString().split('T')[0]}
                                    value={data.finish}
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
