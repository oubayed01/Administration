import { useToast } from "@chakra-ui/react";
import "../../../assets/css/popup.css"
import api from "../../../service";

const Delete = (props: any) => {
    const toast = useToast()
    const setOpenDelete = props.setOpenDelete
    const setBlogPosts = props.setBlogPosts
    const openDelete = props.openDelete
    const id = props.id;
    const userid = window.localStorage.getItem('userid')

    const handleDelete = (id) => {
        if (id === userid) {
            toast({
                title: 'error!!!',
                position: 'top-right',
                description:"you can't delete this",
                status: 'error',
                duration: 2000,
                isClosable: true,
            })
        } else {
            try {
                const data = api.deleteData(props.gate + id);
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
                            setOpenDelete(!openDelete)
                            toast({
                                title: 'Perfect!!!',
                                position: 'top-right',
                                description: "it has been deleted",
                                status: 'success',
                                duration: 2000,
                                isClosable: true,
                            })
                            const data = api.getData(props.gate);

                            data.then(
                                res => {
                                    setBlogPosts(res["hydra:member"])
                                }
                            )
                        }
                    )
                }
            } catch (error) {
                // Handle errors
                console.error('Error:', error);
            }
        }
    }

    return (
        <div className="popup">
            <div className="popup-inner">
                <h2>Delete this article ?</h2>
                <h3> are u sure u want to delete this ? </h3>
                <div className='buttons'>
                    <button type="button" onClick={() => setOpenDelete(!openDelete)}>No</button>
                    <button type="submit" onClick={() => handleDelete(id)}>Yes</button>
                </div>

            </div>
        </div>
    )
}

export default Delete