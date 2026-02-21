import "../../../../assets/css/form.css";
import { LuArrowBigRight } from "react-icons/lu";
import { Input, useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";


const BasicDetails = (props: any) => {

    const toast = useToast()

    const [data, setData] = useState({
        name: "",
        lastname: "",
        email: "",
        post: "",
        password: "",
        picture:"",
        address:"",
        phone:"",
    });

    const handleImage = (e:any) => {
        const path = (e.target.files[0].name).slice(0, (e.target.files[0].name.lastIndexOf(".")));
        setData( {...data,
            "picture": path});
    }

    const handleChange = (name: string, value: string) => {
        setData({
            ...data,
            [name]: value
        });
    }

    const onSubmit = (e: any) => {
        e.preventDefault()

        let valid = true;
        let error = '';

        if (data.name === "" || data.name == undefined) {
            valid = false;
            error = "You need to write a name.";
        } else if (data.lastname === "" || data.lastname == undefined) {
            valid = false;
            error = "You need to write a lastname.";
        } else if (data.email === "" || data.email == undefined) {
            valid = false;
            error = "You need to write a email.";
        } else if (data.post === "" || data.post == undefined) {
            valid = false;
            error = "You need to write a post.";
        }else if (data.address === "" || data.address == undefined) {
            valid = false;
            error = "You need to write a address.";
        }else if (data.phone === "" || data.phone == undefined) {
            valid = false;
            error = "You need to write a phone.";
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

            props.actions({ "data": data })

        }
    };

    useEffect(() => {
        let initVal = props.prevdata.data;

        setData({
            name: initVal ? initVal.name : "",
            lastname: initVal ? initVal.lastname : "",
            email: initVal ? initVal.email : "",
            post: initVal ? initVal.post : "",
            password: initVal ? initVal.password : "",
            picture :initVal ? initVal.picture :"",
            address:initVal ? initVal.address:"",
            phone:initVal ? initVal.phone :"",
        })

    }, [])

    return (
        <>
            <form onSubmit={onSubmit}>
                <div className='container container-admin'>
                    <div className="div-form">
                        <div className="row">
                            <div className="col">
                                <label htmlFor="prenom">Name</label>
                                <Input
                                    placeholder="Name"
                                    name="name"
                                    value={data.name}
                                    className={`form-control `}
                                    onChange={(e) => handleChange("name", e.target.value)}
                                />
                            </div>

                            <div className="col">
                                <label htmlFor="prenom">LastName</label>
                                <Input
                                    name="lastname"
                                    placeholder="LastName"
                                    value={data.lastname}
                                    className={`form-control `}
                                    onChange={(e) => handleChange("lastname", e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">

                                <label htmlFor="prenom">Email</label>

                                <Input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={data.email}
                                    className={`form-control`}
                                    onChange={(e) => handleChange("email", e.target.value)}
                                />
                            </div>

                            <div className="col">

                                <label htmlFor="prenom">Post</label>


                                <Input
                                    name="post"
                                    placeholder="Post"
                                    value={data.post}
                                    className={`form-control`}
                                    onChange={(e) => handleChange("post", e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">
                                <label htmlFor="prenom">Address</label>
                                <Input
                                    type="text"
                                    name="Address"
                                    placeholder="Address"
                                    value={data.address}
                                    className={`form-control`}
                                    onChange={(e) => handleChange("address", e.target.value)}
                                />
                            </div>
                            <div className="col">
                                <label htmlFor="prenom">Phone</label>
                                <Input
                                    type="text"
                                    name="Phone"
                                    placeholder="Phone"
                                    value={data.phone}
                                    className={`form-control`}
                                    onChange={(e) => handleChange("phone", e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="row">
                            <div className="col">
                                <label htmlFor="prenom">Picture:</label>
                                <Input type="file" onChange={(e) => handleImage(e)} accept="image/png, image/gif, image/jpeg"/>
                            </div>

                            <div className="col">
                            <label htmlFor="prenom">Password</label>
                                <Input
                                    name="password"
                                    placeholder="Password"
                                    value={data.password}
                                    className={`form-control`}
                                    onChange={(e) => handleChange("password", e.target.value)}
                                />
                            </div>
                        </div>

                        <div className='buttons-stepper'>
                            <button type="button" />
                            <button type="submit" className='button-next'><LuArrowBigRight style={{ color: "white", fontSize: "1.5em", alignContent: "center" }} /></button>
                        </div>
                    </div>
                </div >

            </form >
        </>
    );
};

export default BasicDetails;
