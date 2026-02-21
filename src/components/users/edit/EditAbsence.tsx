import "../../../assets/css/form.css";
import { LuCheck } from "react-icons/lu";
import { Input, Radio, RadioGroup, Select, Stack, useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import api from "../../../service";
import getYesterday from "../../common/Yesterday"
import formatDate from "../../common/FormatDateYYYY"
import { useNavigate } from "react-router-dom";


const BasicDetails = (props: any) => {

    const toast = useToast()
    const navigate = useNavigate()
    const yesterdayDate = getYesterday();

    const [lists, setLists] = useState([]);
    const [id, setId] = useState(props.absence.employee.id)
    const [data, setData] = useState(props.absence);

    const handleChange = (name: string, value: string) => {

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

            let dataToPush;
            let finish;
            let approved;

            if (data.finish == "") {
                finish = data.start;
            } else {
                finish = data.finish;
            }

            if (data.approved == "true") {
                approved = true
            } else {
                approved = false
            }

            dataToPush = {
                employee: `api/users/${id}`,
                type: data.type,
                start: data.start,
                finish: finish,
                approved: approved,
            }

            try {
                api.putData(`api/absences/${props.absence.id}`, dataToPush).then(res => {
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
                        const data = api.getData(`api/absences`);

                        data.then(
                            res => {
                                props.setBlogPosts(res["hydra:member"])
                            }
                        )
                        props.setOpenEdit(!props.openEdit)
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
                <div className="popup">
                    <div className="popup-inner">
                        <center><h3>Edit Absence</h3></center>
                        <div className="row">
                            <div className="col">
                                <label htmlFor="fonction">User </label>


                                <Select onChange={(e) => setId(e.target.value)} value={id} name="userid">
                                    <option value="" disabled>--- List ---</option>
                                    {lists.map((list: any) => (
                                        <option key={list.id} value={list.id}>
                                            {list.name}
                                        </option>
                                    ))}
                                </Select>

                            </div>
                            <div className="col">
                                <label htmlFor="prenom">Type</label>


                                <Input
                                    placeholder="Type"
                                    name="type"
                                    value={data.type}
                                    className={`form-control `}
                                    onChange={(e) => handleChange('type', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">
                                <label htmlFor="prenom">Date Start</label>

                                <Input
                                    type="date"
                                    name="start"
                                    placeholder="LastName"
                                    min={new Date().toISOString().split('T')[0]}
                                    value={formatDate(data.start)}
                                    className={`form-control `}
                                    onChange={(e) => handleChange('start', e.target.value)}
                                />
                            </div>
                            <div className="col">
                                <label htmlFor="prenom">Date Finish</label>

                                <Input
                                    type="date"
                                    name="finish"
                                    min={new Date().toISOString().split('T')[0]}
                                    value={formatDate(data.finish)}
                                    className={`form-control`}
                                    onChange={(e) => handleChange('finish', e.target.value)}
                                />
                            </div>
                        </div>



                        <div className="col-md-12 form-group">
                            <div className='col-sm-3'>
                                <label htmlFor="prenom">Approved ?</label>
                            </div>
                            <div className='col-sm-9'>
                                <RadioGroup onChange={(value) => handleChange('approved', value)} value={data.approved.toString()} name="approved">
                                    <Stack direction='row'>
                                        <Radio value='true'><div style={{ color: "black" }}>Yes</div></Radio>
                                        <Radio value='false'><div style={{ color: "black" }}>No</div></Radio>
                                    </Stack>
                                </RadioGroup>
                            </div>
                        </div>


                        <div className='buttons-edit'>
                            <button type="button" onClick={() => props.setOpenEdit(!props.openEdit)}>No</button>
                            <button type="submit">Yes</button>
                        </div>
                    </div>
                </div >

            </form>
        </>
    );
};

export default BasicDetails;
