import React,{ useState } from "react"
import "../../assets/css/popup.css"
import api from "../../service"

import { useToast } from '@chakra-ui/react'

const popup = (props: any) => {

    const [picture, setPicture] = useState(props.image)
    const toast = useToast()

    const handleImage = (e:any) => {
        const path = (e.target.files[0].name).slice(0, (e.target.files[0].name.lastIndexOf(".")));
        setPicture(path);
    }

    const handleSubmit = (e:any) => {
        e.preventDefault()

        let validate = true;
        let msg = ""

        if(picture == props.image){
            validate = false;
            msg= "u need to change the pic"
        }

        if(validate == false){
            console.log(msg)
        }else{
            try{
                api.putData("api/change-picture", {
                    "picture": picture,
                    "userid": props.id
                }).then( res =>{
                    if(res.status==401){
                        console.log(res.error);
                    }else{
                        console.log(res.error);
                        toast({
                            title: 'Perfect!!!',
                            position: 'top-right',
                            description: res.error,
                            status: 'success',
                            duration: 2000,
                            isClosable: true,
                        });

                        const data = api.getData(`api/users/${props.id}`);

                        data.then(
                            res => {
                                props.setUser(res)
                            }
                        )

                        props.setOpen(false)
                    }
                })
                
            }catch(error){
                console.log(error)
            }
        }

    }

    return (
        <div className="popup">
            <div className="popup-inner">
                <h2>Change Picture</h2>
                <form onSubmit={handleSubmit}>
                    <input type="file" onChange={(e) => handleImage(e)} accept="image/png, image/gif, image/jpeg" />
                    <div className='buttons'>
                        <button type='button'  onClick={() => props.setOpen(false)}>Close</button>
                        <button type="submit" >Submit</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default popup