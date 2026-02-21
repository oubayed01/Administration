import "../../../assets/css/form.css";
import { Input, Radio, RadioGroup, Select, Stack, useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import api from "../../../service";
import formatDate from "../../common/FormatDateYYYY"


const BasicDetails = (props: any) => {

    const toast = useToast()

    const [lists, setLists] = useState([]);
    const [id, setId] = useState(props.contract.employee.id)
    const [data, setData] = useState(props.contract);

    const handleChange = (name: string, value: string) => {

        // Convert date format if needed
        const formattedValue = name.includes('date') ? formatDate(value) : value;

        setData({
            ...data,
            [name]: formattedValue,
        });

        console.log("name:", name, "value:", value)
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


    const onSubmit = async (e: any) => {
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
            let signed;

            if (data.finish == "") {
                finish = data.start;
            } else {
                finish = data.finish;
            }

            if (data.signed == "true") {
                signed = true
            } else {
                signed = false
            }

            dataToPush = {
                employee: `api/users/${id}`,
                type: data.type,
                start: data.start,
                finish: finish,
                signed: signed,
            }

            try {
                const res = await api.putData(`api/contracts/${props.contract.id}`, dataToPush)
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

                    await new Promise(resolve => setTimeout(resolve, 1000));

                    const updatedData = await api.getData(`api/contracts`);

                    props.setBlogPosts(updatedData["hydra:member"]);

                    props.setOpenEdit(!props.openEdit)
                }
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
                        <center><h3>Edit Contract</h3></center>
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
                                <Select onChange={(e) => handleChange('type', e.target.value)} value={data.type} name="type">
                                    <option value="" disabled>--- List ---</option>
                                    <option value="CDD">CDD</option>
                                    <option value="CDI">CDI</option>
                                </Select>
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
                                <label htmlFor="prenom">Signed ?</label>
                            </div>
                            <div className='col-sm-9'>
                                <RadioGroup onChange={(value) => handleChange('signed', value)} value={data.signed.toString()} name="signed">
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
